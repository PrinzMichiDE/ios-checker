// Deutsch/English: Webhook-API für externe Systeme mit HMAC-Validierung

import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
import { z } from "zod";
import { checkRateLimit, rateLimitKeyParts } from "@/lib/rateLimit";
import { err, ok } from "@/lib/apiResponse";
import { rememberKey } from "@/lib/replayCache";
import { validateCsrfToken } from "@/lib/csrf";

export async function POST(request: NextRequest) {
  try {
    // CSRF für Browser-Quellen (optional, nicht für Server-zu-Server erforderlich)
    const csrfSecret = process.env.NEXTAUTH_SECRET || process.env.ENCRYPTION_KEY || "csrf-secret";
    const isBrowser = request.headers.get('origin');
    if (isBrowser && !(await validateCsrfToken(csrfSecret))) {
      return err('CSRF_INVALID', { status: 403 });
    }

    // Rate Limit (IP + webhook)
    const clientIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'ip:unknown';
    const rl = checkRateLimit(rateLimitKeyParts(['webhook', clientIp]));
    if (!rl.allowed) {
      return err('RATE_LIMITED', { status: 429, meta: { resetAt: rl.resetAt } });
    }

    // HMAC-Validierung
    const signature = request.headers.get('x-webhook-signature');
    const timestamp = request.headers.get('x-webhook-timestamp');
    
    if (!signature || !timestamp) {
      return err("MISSING_SIGNATURE", { status: 401 });
    }

    // Timestamp-Validierung (5 Minuten Toleranz)
    const now = Math.floor(Date.now() / 1000);
    const requestTime = parseInt(timestamp);
    if (Math.abs(now - requestTime) > 300) {
      return err("TIMESTAMP_EXPIRED", { status: 401 });
    }

    // Request-Body für HMAC-Berechnung
    const body = await request.text();
    const expectedSignature = createHmac('sha256', process.env.WEBHOOK_HMAC_SECRET!)
      .update(`${timestamp}.${body}`)
      .digest('hex');

    if (signature !== expectedSignature) {
      return err("INVALID_SIGNATURE", { status: 401 });
    }

    // Webhook-Payload verarbeiten
    let payload;
    try {
      payload = JSON.parse(body);
    } catch (error) {
      return err("INVALID_JSON", { status: 400 });
    }

    // Webhook-Typ verarbeiten (Zod Validierung)
    const payloadSchema = z.object({
      type: z.string().min(1),
      data: z.unknown(),
      idempotencyKey: z.string().min(16),
    }).strict();
    const validated = payloadSchema.safeParse(payload);
    if (!validated.success) {
      return err("INVALID_REQUEST", { status: 400, details: validated.error.flatten() });
    }

    const { type, data, idempotencyKey } = validated.data;

    // Anti-Replay prüfen
    if (!rememberKey(`${timestamp}:${idempotencyKey}`)) {
      return err("REPLAY_DETECTED", { status: 409 });
    }
    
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
    return ok({ received: true, timestamp: new Date().toISOString(), type });

  } catch (error) {
    console.error("Webhook API Fehler:", error);
    if (error instanceof Error) {
      return err("INTERNAL_ERROR", { status: 500, details: error.message });
    }
    return err("INTERNAL_ERROR", { status: 500 });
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


