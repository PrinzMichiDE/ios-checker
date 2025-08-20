// Deutsch: Liefert/Setzt CSRF-Token (Double-Submit)
// English: Issues/Sets CSRF token (double-submit)

import { NextResponse } from "next/server";
import { CSRF_HEADER_NAME, generateCsrfToken, setCsrfCookie } from "@/lib/csrf";

export async function GET() {
	const secret = process.env.NEXTAUTH_SECRET || process.env.ENCRYPTION_KEY || "csrf-secret";
	const token = generateCsrfToken(secret);
	await setCsrfCookie(token);
	return NextResponse.json({ success: true, data: { headerName: CSRF_HEADER_NAME, token } });
}


