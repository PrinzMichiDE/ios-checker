import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

// Deutsch: Test-API um Session-Informationen zu überprüfen
// English: Test API to check session information

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ 
        error: "Keine Session gefunden",
        session: null 
      }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      session: {
        user: session.user,
        expires: session.expires,
        // Zusätzliche Session-Informationen
        role: (session.user as any).role,
        authType: (session as any).authType,
        mfaVerified: (session as any).mfaVerified
      }
    });

  } catch (error) {
    console.error("Test Session API Fehler:", error);
    return NextResponse.json({ 
      error: "Interner Fehler",
      details: error instanceof Error ? error.message : "Unbekannter Fehler"
    }, { status: 500 });
  }
}

