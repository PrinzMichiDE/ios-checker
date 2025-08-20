import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { decryptAesGcm } from "@/lib/crypto";
import { ok, err } from "@/lib/apiResponse";
import { checkRateLimit, rateLimitKeyParts } from "@/lib/rateLimit";
import { assertRole } from "@/lib/rbac";

// Deutsch/English: Quiz-API für das Abrufen von Fragenkatalogen mit monatlichen zufälligen Fragen
export async function GET(request: NextRequest) {
  try {
    // Authentifizierung prüfen
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return err("UNAUTHORIZED", { status: 401 });
    }

    // Rate Limit pro Nutzer
    const rl = checkRateLimit(rateLimitKeyParts(["quiz", session.user.name ?? "anon"]));
    if (!rl.allowed) {
      return err("RATE_LIMITED", { status: 429, meta: { resetAt: rl.resetAt } });
    }

    // Benutzerrolle aus der Datenbank abrufen (über username statt email)
    const user = await prisma.user.findFirst({
      where: { username: session.user.name! },
      select: { role: true }
    });

    if (!user) {
      return err("USER_NOT_FOUND", { status: 404 });
    }

    // RBAC: Alle Rollen dürfen Quiz ziehen, optional strenger gestalten
    const guard = assertRole(user.role, ["mitarbeiter", "fuehrungskraft", "iso-auditor", "admin"]);
    if (!guard.allowed) {
      return err("INSUFFICIENT_PERMISSIONS", { status: 403 });
    }

    // Fragenkatalog abrufen (verschlüsselt) - neuester zuerst
    const fragenkatalog = await prisma.fragenkatalog.findFirst({
      orderBy: { erstellungsdatum: "desc" }
    });

    if (!fragenkatalog) {
      return err("NO_ACTIVE_CATALOG", { status: 404 });
    }

    // Fragen verarbeiten (verschlüsselt oder unverschlüsselt)
    let fragen;
    try {
      // Prüfen ob fragen bereits ein Objekt ist (Prisma auto-parsing)
      if (typeof fragenkatalog.fragen === 'object' && fragenkatalog.fragen !== null) {
        fragen = fragenkatalog.fragen;
        console.log("Fragen sind bereits ein Objekt (Prisma auto-parsing)");
      } else if (typeof fragenkatalog.fragen === 'string') {
        // Versuche zuerst Entschlüsselung
        if (process.env.ENCRYPTION_KEY) {
          try {
            const decryptedFragen = await decryptAesGcm(fragenkatalog.fragen, process.env.ENCRYPTION_KEY);
            fragen = JSON.parse(decryptedFragen);
            console.log("Fragen erfolgreich entschlüsselt");
          } catch (decryptError) {
            console.log("Entschlüsselung fehlgeschlagen, versuche unverschlüsselte Fragen...");
            // Fallback: Versuche unverschlüsselte Fragen zu parsen
            fragen = JSON.parse(fragenkatalog.fragen);
          }
        } else {
          // Kein Verschlüsselungsschlüssel gesetzt, verwende unverschlüsselte Fragen
          fragen = JSON.parse(fragenkatalog.fragen);
          console.log("Unverschlüsselte Fragen erfolgreich geparst");
        }
      } else {
        throw new Error(`Unerwarteter Fragetyp: ${typeof fragenkatalog.fragen}`);
      }
    } catch (error) {
      console.error("Fehler beim Verarbeiten der Fragen:", error);
      console.error("Fragen-Content:", fragenkatalog.fragen);
      return err("QUESTIONS_PARSING_FAILED", { status: 500 });
    }

    // Tägliche zufällige Fragen für diesen Benutzer auswählen
    const dailyQuestions = getDailyRandomQuestionsForUser(fragen.questions || [], 15, session.user.name!);
    console.log(`Tägliche Fragen für ${session.user.name} ausgewählt: ${dailyQuestions.length} von ${fragen.questions?.length || 0} verfügbaren Fragen`);

    // Prüfen ob Benutzer bereits heute teilgenommen hat
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingResult = await prisma.mitarbeiterErgebnis.findFirst({
      where: {
        userId: session.user.name!, // username statt id
        datum: {
          gte: today,
          lt: tomorrow
        }
      }
    });

    if (existingResult) {
      return err("ALREADY_COMPLETED_TODAY", { status: 400 });
    }

    return ok({
      id: fragenkatalog.id,
      title: `Täglicher Wissens-Check` as const,
      description: `15 zufällige Fragen für ${today.toLocaleDateString('de-DE')}`,
      fragen: {
        ...fragen,
        questions: dailyQuestions,
      },
      maxPunkte: dailyQuestions.length,
      totalAvailable: fragen.questions?.length || 0,
      dailySelection: true,
      date: today.toISOString(),
    });

  } catch (error) {
    console.error("Quiz API Fehler:", error);
    if (error instanceof Error) {
      return err("INTERNAL_ERROR", { status: 500, details: error.message });
    }
    return err("INTERNAL_ERROR", { status: 500 });
  }
}

/**
 * Wählt jeden Tag zufällige Fragen für einen spezifischen Benutzer aus dem Fragenkatalog aus
 * @param allQuestions Alle verfügbaren Fragen
 * @param count Anzahl der auszuwählenden Fragen (Standard: 15)
 * @param userId Benutzer-ID für benutzer-spezifische Auswahl
 * @returns Array mit zufälligen Fragen für den aktuellen Tag
 */
function getDailyRandomQuestionsForUser(allQuestions: any[], count: number = 15, userId: string): any[] {
  if (!Array.isArray(allQuestions) || allQuestions.length === 0) {
    return [];
  }

  // Wenn weniger Fragen verfügbar sind als gewünscht, alle zurückgeben
  if (allQuestions.length <= count) {
    return allQuestions;
  }

  // Aktueller Tag für konsistente Auswahl
  const now = new Date();
  const dayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  
  // Seed für deterministische aber täglich wechselnde Zufallsauswahl pro Benutzer
  const seed = hashString(`${dayKey}-${userId}`);
  const shuffled = shuffleWithSeed([...allQuestions], seed);
  
  // Erste 'count' Fragen zurückgeben
  return shuffled.slice(0, count);
}

/**
 * Shuffled Array mit deterministischem Seed
 * @param array Zu mischendes Array
 * @param seed Seed für reproduzierbare Ergebnisse
 * @returns Gemischtes Array
 */
function shuffleWithSeed<T>(array: T[], seed: number): T[] {
  const shuffled = [...array];
  let currentSeed = seed;
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    currentSeed = (currentSeed * 9301 + 49297) % 233280;
    const j = Math.floor((currentSeed / 233280) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

/**
 * Einfache Hash-Funktion für Strings
 * @param str Zu hashender String
 * @returns Numerischer Hash
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}


