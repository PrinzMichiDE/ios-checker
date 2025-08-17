import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prismaClient";

// Deutsch/English: Test-API für Datenbankverbindung
// English: Test API for database connection

export async function GET() {
  try {
    console.log("Test-DB API - Starte Datenbankabfrage...");
    
    // Einfache Abfrage testen
    const userCount = await prisma.user.count();
    const resultCount = await prisma.mitarbeiterErgebnis.count();
    const catalogCount = await prisma.fragenkatalog.count();
    
    console.log("Test-DB API - Ergebnisse:", { userCount, resultCount, catalogCount });
    
    // Alle Ergebnisse abrufen
    const allResults = await prisma.mitarbeiterErgebnis.findMany({
      take: 5,
      orderBy: { datum: "desc" }
    });
    
    console.log("Test-DB API - Erste 5 Ergebnisse:", allResults);
    
    return NextResponse.json({
      success: true,
      data: {
        userCount,
        resultCount,
        catalogCount,
        sampleResults: allResults
      }
    });
    
  } catch (error) {
    console.error("Test-DB API Fehler:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Unbekannter Fehler" },
      { status: 500 }
    );
  }
}

