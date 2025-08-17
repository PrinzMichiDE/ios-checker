import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { decryptAesGcm } from "@/lib/crypto";

// Deutsch/English: Dashboard-API für Führungskräfte und ISO-Auditoren mit detaillierten Analysen
export async function GET(request: NextRequest) {
  try {
    // Authentifizierung prüfen
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "UNAUTHORIZED" },
        { status: 401 }
      );
    }

    // Benutzerrolle aus der Datenbank abrufen
    const user = await prisma.user.findFirst({
      where: { username: session.user.name! },
      select: { role: true }
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "USER_NOT_FOUND" },
        { status: 404 }
      );
    }

    // Nur Führungskräfte und ISO-Auditoren haben Zugriff
    if (!["fuehrungskraft", "iso-auditor"].includes(user.role)) {
      return NextResponse.json(
        { success: false, error: "INSUFFICIENT_PERMISSIONS" },
        { status: 403 }
      );
    }

    // URL-Parameter für Filterung
    const { searchParams } = new URL(request.url);
    const department = searchParams.get("department") || "";
    const startDate = searchParams.get("startDate") || "";
    const endDate = searchParams.get("endDate") || "";
    const specificUser = searchParams.get("user") || "";

    console.log("Dashboard API - Filter:", { department, startDate, endDate, specificUser });

    // Datumsfilter erstellen
    const dateFilter: any = {};
    if (startDate) {
      dateFilter.gte = new Date(startDate);
    }
    if (endDate) {
      dateFilter.lte = new Date(endDate);
    }

    // Alle Mitarbeiterergebnisse abrufen - ohne Datumsfilter für den Anfang
    let results = await prisma.mitarbeiterErgebnis.findMany({
      orderBy: { datum: "desc" }
    });

    console.log("Dashboard API - Gefundene Ergebnisse (ohne Filter):", results.length);
    console.log("Dashboard API - Erste Ergebnisse:", results.slice(0, 2));

    // Wenn keine Ergebnisse gefunden wurden, leere Arrays zurückgeben
    if (results.length === 0) {
      console.log("Dashboard API - Keine Ergebnisse gefunden, gebe leere Daten zurück");
      return NextResponse.json({
        success: true,
        data: {
          participants: 0,
          avgScore: 0,
          participantStats: [],
          questionStats: [],
          timeDistribution: [],
          catalogStats: {
            total: 0,
            latest: null,
            active: 0
          },
          filters: {
            department,
            startDate,
            endDate,
            specificUser
          },
          recentResults: []
        }
      });
    }

    // Ergebnisse entschlüsseln
    const decryptedResults = await Promise.all(
      results.map(async (result) => {
        let antworten, auditLog;
        
        try {
          // Prüfen ob die Daten bereits entschlüsselt sind
          if (typeof result.antworten === 'string' && result.antworten.startsWith('{')) {
            // Bereits JSON - direkt parsen
            antworten = JSON.parse(result.antworten);
          } else if (typeof result.antworten === 'string' && result.antworten.length > 100) {
            // Verschlüsselt - entschlüsseln
            if (process.env.ENCRYPTION_KEY) {
              antworten = await decryptAesGcm(result.antworten, process.env.ENCRYPTION_KEY);
              antworten = typeof antworten === 'string' ? JSON.parse(antworten) : antworten;
            } else {
              // Fallback: Verwende die ursprünglichen Daten
              antworten = result.antworten;
            }
          } else {
            // Bereits ein Objekt
            antworten = result.antworten;
          }

          // Gleiches für auditLog
          if (typeof result.auditLog === 'string' && result.auditLog.startsWith('{')) {
            auditLog = JSON.parse(result.auditLog);
          } else if (typeof result.auditLog === 'string' && result.auditLog.length > 100) {
            if (process.env.ENCRYPTION_KEY) {
              auditLog = await decryptAesGcm(result.auditLog, process.env.ENCRYPTION_KEY);
              auditLog = typeof auditLog === 'string' ? JSON.parse(auditLog) : auditLog;
            } else {
              auditLog = result.auditLog;
            }
          } else {
            auditLog = result.auditLog;
          }
          
          return {
            ...result,
            antworten,
            auditLog
          };
        } catch (error) {
          console.error("Fehler beim Entschlüsseln der Ergebnisse:", error);
          // Fallback: Verwende die ursprünglichen Daten
          return {
            ...result,
            antworten: result.antworten,
            auditLog: result.auditLog
          };
        }
      })
    );

    console.log("Dashboard API - Entschlüsselte Ergebnisse:", decryptedResults.length);
    console.log("Dashboard API - Erste entschlüsselte Ergebnisse:", decryptedResults.slice(0, 2));

    // Abteilungsfilter anwenden (Platzhalter - würde mit echten Abteilungsdaten verknüpft)
    if (department) {
      // Hier würde die echte Abteilungslogik implementiert
      console.log(`Abteilungsfilter: ${department} (Platzhalter)`);
    }

    // Statistiken berechnen
    const totalParticipants = decryptedResults.length;
    const avgScore = totalParticipants > 0 
      ? decryptedResults.reduce((sum, result) => sum + result.punkte, 0) / totalParticipants 
      : 0;

    console.log("Dashboard API - Statistiken:", { totalParticipants, avgScore });

    // Fragenkatalog-Statistiken
    const catalogStats = await prisma.fragenkatalog.findMany({
      select: {
        id: true,
        erstellungsdatum: true,
        hash: true
      },
      orderBy: { erstellungsdatum: "desc" }
    });

    // Aktueller Fragenkatalog mit Fragen laden
    const currentCatalog = await prisma.fragenkatalog.findFirst({
      orderBy: { erstellungsdatum: "desc" }
    });

    let catalogQuestions: any[] = [];
    if (currentCatalog) {
      try {
        let parsedFragen: any;
        
        // Robustere Behandlung der Fragen-Entschlüsselung
        if (typeof currentCatalog.fragen === 'string' && currentCatalog.fragen.startsWith('{')) {
          // Bereits JSON - direkt parsen
          parsedFragen = JSON.parse(currentCatalog.fragen);
        } else if (typeof currentCatalog.fragen === 'string' && currentCatalog.fragen.length > 100) {
          // Verschlüsselt - entschlüsseln
          if (process.env.ENCRYPTION_KEY) {
            const decryptedFragen = await decryptAesGcm(currentCatalog.fragen, process.env.ENCRYPTION_KEY);
            parsedFragen = typeof decryptedFragen === 'string' ? JSON.parse(decryptedFragen) : decryptedFragen;
          } else {
            // Fallback: Verwende die ursprünglichen Daten
            parsedFragen = JSON.parse(currentCatalog.fragen);
          }
        } else {
          // Bereits ein Objekt
          parsedFragen = currentCatalog.fragen;
        }
        
        // Fragen-Array extrahieren
        catalogQuestions = Array.isArray(parsedFragen?.questions) ? parsedFragen.questions : [];
        
      } catch (error) {
        console.error("Fehler beim Laden der Fragen:", error);
        // Fallback: Leeres Array
        catalogQuestions = [];
      }
    }

    console.log("Dashboard API - Fragenkatalog geladen:", catalogQuestions?.length || 0);

    // Detaillierte Teilnehmeranalyse
    const participantAnalysis = decryptedResults.reduce((acc, result) => {
      const userId = result.userId;
      if (!acc[userId]) {
        acc[userId] = {
          userId,
          totalScore: 0,
          attempts: 0,
          lastAttempt: result.datum,
          questions: []
        };
      }
      
      acc[userId].totalScore += result.punkte;
      acc[userId].attempts += 1;
      acc[userId].questions.push({
        fragenkatalogId: result.fragenkatalogId,
        punkte: result.punkte,
        datum: result.datum
      });
      
      return acc;
    }, {} as Record<string, any>);

    // Top-Performer und Verbesserungsbedarf
    const participantStats = Object.values(participantAnalysis).map((participant: any) => ({
      userId: participant.userId,
      avgScore: participant.totalScore / participant.attempts,
      attempts: participant.attempts,
      lastAttempt: participant.lastAttempt,
      totalScore: participant.totalScore
    }));

    participantStats.sort((a, b) => b.avgScore - a.avgScore);

    console.log("Dashboard API - Teilnehmer-Statistiken:", participantStats.length);

    // Fragen-spezifische Analyse
    const questionAnalysis = decryptedResults.reduce((acc, result) => {
      if (result.antworten && Array.isArray(result.antworten)) {
        result.antworten.forEach((antwort: any) => {
          const questionId = antwort.questionId || 'unknown';
          if (!acc[questionId]) {
            acc[questionId] = {
              questionId,
              totalAnswers: 0,
              correctAnswers: 0,
              participants: new Set()
            };
          }
          
          acc[questionId].totalAnswers += 1;
          if (antwort.isCorrect) {
            acc[questionId].correctAnswers += 1;
          }
          acc[questionId].participants.add(result.userId);
        });
      }
      return acc;
    }, {} as Record<string, any>);

    // Fragen-Statistiken für Charts
    const questionStats = Object.values(questionAnalysis).map((q: any) => ({
      questionId: q.questionId,
      correctRate: (q.correctAnswers / q.totalAnswers) * 100,
      totalAnswers: q.totalAnswers,
      uniqueParticipants: q.participants.size
    }));

    // Zeitliche Verteilung
    const timeDistribution = decryptedResults.reduce((acc, result) => {
      const date = result.datum.toISOString().split('T')[0];
      if (!acc[date]) {
        acc[date] = { date, count: 0, avgScore: 0, scores: [] };
      }
      acc[date].count += 1;
      acc[date].scores.push(result.punkte);
      return acc;
    }, {} as Record<string, any>);

    // Durchschnittsscores für jeden Tag berechnen
    Object.values(timeDistribution).forEach((day: any) => {
      day.avgScore = day.scores.reduce((sum: number, score: number) => sum + score, 0) / day.scores.length;
      delete day.scores; // Nicht in Response senden
    });

    const responseData = {
      success: true,
      data: {
        // Übersicht
        participants: totalParticipants,
        avgScore: Math.round(avgScore * 100) / 100,
        
        // Detaillierte Statistiken
        participantStats: participantStats.slice(0, 10), // Top 10
        questionStats: questionStats,
        timeDistribution: Object.values(timeDistribution).slice(-30), // Letzte 30 Tage
        
        // Fragenkatalog-Info
        catalogStats: {
          total: catalogStats.length,
          latest: catalogStats[0]?.erstellungsdatum || null,
          active: catalogStats.filter(c => 
            new Date(c.erstellungsdatum) > new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
          ).length
        },

        // Aktuelle Fragen und Antworten
        currentCatalog: {
          id: currentCatalog?.id,
          erstellungsdatum: currentCatalog?.erstellungsdatum,
          questions: catalogQuestions || []
        },

        // Detaillierte Antworten mit Scores
        detailedAnswers: decryptedResults.map(result => ({
          userId: result.userId,
          fragenkatalogId: result.fragenkatalogId,
          punkte: result.punkte,
          datum: result.datum,
          antworten: result.antworten || [],
          auditLog: result.auditLog
        })),
        
        // Filter-Informationen
        filters: {
          department,
          startDate,
          endDate,
          specificUser
        },
        
        // Aktuelle Ergebnisse
        recentResults: decryptedResults.slice(0, 20).map(result => ({
          userId: result.userId,
          fragenkatalogId: result.fragenkatalogId,
          punkte: result.punkte,
          datum: result.datum,
          auditLog: result.auditLog
        }))
      }
    };

    console.log("Dashboard API - Response-Daten:", {
      participants: responseData.data.participants,
      avgScore: responseData.data.avgScore,
      participantStatsCount: responseData.data.participantStats.length,
      questionStatsCount: responseData.data.questionStats.length,
      timeDistributionCount: responseData.data.timeDistribution.length
    });

    return NextResponse.json(responseData);

  } catch (error) {
    console.error("Dashboard API Fehler:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}


