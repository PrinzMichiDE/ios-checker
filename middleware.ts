// Deutsch: Middleware schützt geschützte Routen (App Router) und kann MFA-Prüfung ergänzen
// English: Middleware protects protected routes (App Router) and can add MFA checks

import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const isProtected = pathname.startsWith("/app/(auth)");
	if (!isProtected) return NextResponse.next();

	const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
	if (!token) {
		const loginUrl = new URL("/login", request.url);
		return NextResponse.redirect(loginUrl);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/app/(auth)/(.*)"],
};


