import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prismaClient";

// Deutsch/English: Debug-API für Dashboard-Problem
// English: Debug API for dashboard issue

export async function GET() {
  try {
    console.log("Debug-Dashboard API - Starte Diagnose...");
    
    // 1. Datenbankverbindung testen
    const dbTest = await prisma.$queryRaw`SELECT 1 as test`;
    console.log("DB-Verbindung OK:", dbTest);
    
    // 2. Alle Tabellen zählen
    const userCount = await prisma.user.count();
    const resultCount = await prisma.mitarbeiterErgebnis.count();
    const catalogCount = await prisma.fragenkatalog.count();
    
    console.log("Tabellen-Zählung:", { userCount, resultCount, catalogCount });
    
    // 3. Alle Mitarbeiterergebnisse abrufen
    const allResults = await prisma.mitarbeiterErgebnis.findMany({
      take: 10,
      orderBy: { datum: "desc" }
    });
    
    console.log("Erste 10 Ergebnisse:", allResults);
    
    // 4. Aktuellen Fragenkatalog laden
    const currentCatalog = await prisma.fragenkatalog.findFirst({
      orderBy: { erstellungsdatum: "desc" }
    });
    
    console.log("Aktueller Fragenkatalog:", currentCatalog);
    
    // 5. Fragen parsen (falls vorhanden)
    let questions = [];
    if (currentCatalog?.fragen) {
      try {
        questions = typeof currentCatalog.fragen === 'string' 
          ? JSON.parse(currentCatalog.fragen) 
          : currentCatalog.fragen;
        console.log("Fragen erfolgreich geparst:", questions?.questions?.length || 0);
      } catch (error) {
        console.error("Fehler beim Parsen der Fragen:", error);
        questions = [];
      }
    }
    
    return NextResponse.json({
      success: true,
      debug: {
        databaseConnection: "OK",
        tableCounts: { userCount, resultCount, catalogCount },
        sampleResults: allResults,
        currentCatalog: {
          id: currentCatalog?.id,
          erstellungsdatum: currentCatalog?.erstellungsdatum,
          questionsCount: questions?.questions?.length || 0,
          questionsSample: questions?.questions?.slice(0, 2) || []
        }
      }
    });
    
  } catch (error) {
    console.error("Debug-Dashboard API Fehler:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Unbekannter Fehler" },
      { status: 500 }
    );
  }
}

