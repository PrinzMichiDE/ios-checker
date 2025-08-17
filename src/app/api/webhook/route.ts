// Deutsch/English: Webhook-API für externe Systeme mit HMAC-Validierung

import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";

export async function POST(request: NextRequest) {
  try {
    // HMAC-Validierung
    const signature = request.headers.get('x-webhook-signature');
    const timestamp = request.headers.get('x-webhook-timestamp');
    
    if (!signature || !timestamp) {
      return NextResponse.json(
        { success: false, error: "MISSING_SIGNATURE" },
        { status: 401 }
      );
    }

    // Timestamp-Validierung (5 Minuten Toleranz)
    const now = Math.floor(Date.now() / 1000);
    const requestTime = parseInt(timestamp);
    if (Math.abs(now - requestTime) > 300) {
      return NextResponse.json(
        { success: false, error: "TIMESTAMP_EXPIRED" },
        { status: 401 }
      );
    }

    // Request-Body für HMAC-Berechnung
    const body = await request.text();
    const expectedSignature = createHmac('sha256', process.env.WEBHOOK_HMAC_SECRET!)
      .update(`${timestamp}.${body}`)
      .digest('hex');

    if (signature !== expectedSignature) {
      return NextResponse.json(
        { success: false, error: "INVALID_SIGNATURE" },
        { status: 401 }
      );
    }

    // Webhook-Payload verarbeiten
    let payload;
    try {
      payload = JSON.parse(body);
    } catch (error) {
      return NextResponse.json(
        { success: false, error: "INVALID_JSON" },
        { status: 400 }
      );
    }

    // Webhook-Typ verarbeiten
    const { type, data } = payload;
    
    switch (type) {
      case 'quiz_completed':
        // Quiz-Abschluss von externem System
        console.log('Webhook: Quiz abgeschlossen', data);
        break;
        
      case 'user_sync':
        // Benutzer-Synchronisation
        console.log('Webhook: Benutzer-Synchronisation', data);
        break;
        
      case 'catalog_update':
        // Fragenkatalog-Update
        console.log('Webhook: Katalog-Update', data);
        break;
        
      default:
        console.log('Webhook: Unbekannter Typ', type, data);
    }

    // Erfolgreiche Verarbeitung
    return NextResponse.json({
      success: true,
      data: {
        received: true,
        timestamp: new Date().toISOString(),
        type: type
      }
    });

  } catch (error) {
    console.error("Webhook API Fehler:", error);
    return NextResponse.json(
      { success: false, error: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}

// GET-Methode für Webhook-Validierung
export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      status: "active",
      timestamp: new Date().toISOString()
    }
  });
}


