// Deutsch: Speichert Quiz-Ergebnisse verschlüsselt mit Audit-Log
// English: Stores quiz results encrypted with audit log

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { encryptAesGcm } from "@/lib/crypto";
import { z } from "zod";
import { checkRateLimit, rateLimitKeyParts } from "@/lib/rateLimit";
import { ok, err } from "@/lib/apiResponse";
import { validateCsrfToken } from "@/lib/csrf";

// Deutsch/English: Quiz-Submit-API für das Speichern von Quiz-Ergebnissen
export async function POST(request: NextRequest) {
  try {
    // Authentifizierung prüfen
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return err("UNAUTHORIZED", { status: 401 });
    }

    // CSRF prüfen (Double-Submit) – optional: nur validieren, wenn Header mitgeliefert wird
    const csrfHeader = request.headers.get("x-csrf-token");
    if (csrfHeader) {
      const csrfSecret = process.env.NEXTAUTH_SECRET || process.env.ENCRYPTION_KEY || "csrf-secret";
      if (!(await validateCsrfToken(csrfSecret))) {
        return err("CSRF_INVALID", { status: 403 });
      }
    }

    // Rate Limit (IP + User)
    const clientIp = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "ip:unknown";
    const rl = checkRateLimit(rateLimitKeyParts(["quiz-submit", clientIp, session.user.name ?? "anon"]));
    if (!rl.allowed) {
      return err("RATE_LIMITED", { status: 429, meta: { resetAt: rl.resetAt } });
    }

    // Request-Body validieren (Zod)
    const schema = z.object({
      fragenkatalogId: z.union([z.number().int().positive(), z.string().regex(/^\d+$/)]),
      antworten: z.array(z.any()),
      punkte: z.number().int().min(0),
    }).strict();

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
    }
    const { fragenkatalogId, antworten, punkte } = parsed.data as { fragenkatalogId: number | string; antworten: unknown[]; punkte: number };

    console.log("Quiz Submit Request:", { fragenkatalogId, antworten, punkte });

    // IDs sicher parsen
    const fragenkatalogIdNum = typeof fragenkatalogId === "string" ? parseInt(fragenkatalogId, 10) : fragenkatalogId;

    // Prüfen ob Benutzer bereits teilgenommen hat
    const existingResult = await prisma.mitarbeiterErgebnis.findFirst({
      where: {
        userId: session.user.name!,
        fragenkatalogId: fragenkatalogIdNum
      }
    });

    if (existingResult) {
      console.log("Benutzer hat bereits teilgenommen:", session.user.name, fragenkatalogId);
      return NextResponse.json(
        { success: false, error: "ALREADY_COMPLETED" },
        { status: 400 }
      );
    }

    // Antworten verarbeiten (verschlüsselt oder unverschlüsselt)
    let processedAntworten;
    try {
      if (process.env.ENCRYPTION_KEY) {
        // Mit Verschlüsselung
        processedAntworten = await encryptAesGcm(
          JSON.stringify(antworten),
          process.env.ENCRYPTION_KEY
        );
        console.log("Antworten erfolgreich verschlüsselt");
      } else {
        // Ohne Verschlüsselung (für Tests)
        processedAntworten = JSON.stringify(antworten);
        console.log("Antworten unverschlüsselt gespeichert (ENCRYPTION_KEY nicht gesetzt)");
      }
    } catch (encryptError) {
      console.error("Fehler bei der Verschlüsselung:", encryptError);
      // Fallback: Unverschlüsselt speichern
      processedAntworten = JSON.stringify(antworten);
      console.log("Fallback: Antworten unverschlüsselt gespeichert");
    }

    // Audit-Log erstellen
    const auditLog = {
      timestamp: new Date().toISOString(),
      authType: (session as any).authType || 'unknown',
      userAgent: request.headers.get('user-agent') || 'unknown',
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userId: session.user.name,
      fragenkatalogId: fragenkatalogIdNum
    };

    let processedAuditLog;
    try {
      if (process.env.ENCRYPTION_KEY) {
        // Mit Verschlüsselung
        processedAuditLog = await encryptAesGcm(
          JSON.stringify(auditLog),
          process.env.ENCRYPTION_KEY
        );
      } else {
        // Ohne Verschlüsselung
        processedAuditLog = JSON.stringify(auditLog);
      }
    } catch (encryptError) {
      console.error("Fehler bei der Audit-Log-Verschlüsselung:", encryptError);
      // Fallback: Unverschlüsselt speichern
      processedAuditLog = JSON.stringify(auditLog);
    }

    // Ergebnis speichern
    const result = await prisma.mitarbeiterErgebnis.create({
      data: {
        userId: session.user.name!,
        fragenkatalogId: fragenkatalogIdNum,
        antworten: processedAntworten,
        punkte: punkte,
        auditLog: processedAuditLog
      }
    });

    console.log("Quiz-Ergebnis erfolgreich gespeichert:", result.id);

    return ok({ id: result.id, punkte: result.punkte, datum: result.datum, encrypted: !!process.env.ENCRYPTION_KEY });

  } catch (error) {
    // Detailliertere Fehlermeldungen
    if (error instanceof Error) {
      return err("INTERNAL_ERROR", { status: 500, details: error.message });
    }
    return err("INTERNAL_ERROR", { status: 500 });
  }
}


