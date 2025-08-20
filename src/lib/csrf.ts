// Deutsch: Einfacher CSRF-Schutz (Double-Submit-Cookie)
// English: Simple CSRF protection (double-submit cookie)

import { cookies, headers } from "next/headers";
import { randomBytes, createHmac } from "crypto";

const CSRF_COOKIE = "csrf_token";
const CSRF_HEADER = "x-csrf-token";

export function generateCsrfToken(secret: string): string {
	const token = randomBytes(16).toString("hex");
	const sig = createHmac("sha256", secret).update(token).digest("hex");
	return `${token}.${sig}`;
}

export async function setCsrfCookie(token: string) {
	// Nicht httpOnly, damit Double-Submit-Header vom Client gesetzt werden kann
	const cookieStore = await cookies();
	cookieStore.set(CSRF_COOKIE, token, { httpOnly: false, sameSite: "strict", secure: true, path: "/" });
}

export async function validateCsrfToken(secret: string): Promise<boolean> {
	const cookieStore = await cookies();
	const headerStore = await headers();
	
	const cookie = cookieStore.get(CSRF_COOKIE)?.value;
	const header = headerStore.get(CSRF_HEADER) || "";
	
	if (!cookie || !header) return false;
	if (cookie !== header) return false;
	
	const [token, sig] = cookie.split(".");
	const expected = createHmac("sha256", secret).update(token).digest("hex");
	return sig === expected;
}

export const CSRF_HEADER_NAME = CSRF_HEADER;


