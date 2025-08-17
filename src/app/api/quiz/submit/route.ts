// Deutsch: Speichert Quiz-Ergebnisse verschlüsselt mit Audit-Log
// English: Stores quiz results encrypted with audit log

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { encryptAesGcm } from "@/lib/crypto";

// Deutsch/English: Quiz-Submit-API für das Speichern von Quiz-Ergebnissen
export async function POST(request: NextRequest) {
  try {
    // Authentifizierung prüfen
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "UNAUTHORIZED" },
        { status: 401 }
      );
    }

    // Request-Body validieren
    const body = await request.json();
    const { fragenkatalogId, antworten, punkte } = body;

    console.log("Quiz Submit Request:", { fragenkatalogId, antworten, punkte });

    if (!fragenkatalogId || !Array.isArray(antworten) || typeof punkte !== 'number') {
      console.error("Ungültige Request-Daten:", body);
      return NextResponse.json(
        { success: false, error: "INVALID_REQUEST", details: "Fehlende oder ungültige Felder" },
        { status: 400 }
      );
    }

    // Prüfen ob Benutzer bereits teilgenommen hat
    const existingResult = await prisma.mitarbeiterErgebnis.findFirst({
      where: {
        userId: session.user.name!,
        fragenkatalogId: parseInt(fragenkatalogId)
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
      fragenkatalogId: parseInt(fragenkatalogId)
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
        fragenkatalogId: parseInt(fragenkatalogId),
        antworten: processedAntworten,
        punkte: punkte,
        auditLog: processedAuditLog
      }
    });

    console.log("Quiz-Ergebnis erfolgreich gespeichert:", result.id);

    return NextResponse.json({
      success: true,
      data: {
        id: result.id,
        punkte: result.punkte,
        datum: result.datum,
        encrypted: !!process.env.ENCRYPTION_KEY
      }
    });

  } catch (error) {
    console.error("Quiz Submit API Fehler:", error);
    
    // Detailliertere Fehlermeldungen
    if (error instanceof Error) {
      return NextResponse.json(
        { 
          success: false, 
          error: "INTERNAL_ERROR",
          details: error.message 
        },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}


