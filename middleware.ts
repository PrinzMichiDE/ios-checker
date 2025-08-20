// Deutsch: Middleware schützt geschützte Routen (App Router) und kann MFA-Prüfung ergänzen
// English: Middleware protects protected routes (App Router) and can add MFA checks

import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import prisma from "@/lib/prismaClient";

export async function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const isProtected = pathname.startsWith("/app/(auth)");
	if (!isProtected) return NextResponse.next();

	const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
	if (!token) {
		const loginUrl = new URL("/login", request.url);
		return NextResponse.redirect(loginUrl);
	}


	// MFA-Gate: Cookie-Flag prüfen
	const mfaCookie = request.cookies.get("mfa_verified")?.value === "1";
	if (!mfaCookie && !pathname.startsWith("/mfa")) {
		const mfaUrl = new URL("/mfa", request.url);
		return NextResponse.redirect(mfaUrl);
	}

	// PageAccess-Check: falls Pfad in DB hinterlegt, nur für zulässige Rollen erlauben
	try {
		const page = await prisma.pageAccess.findUnique({ where: { path: pathname }, include: { roles: { include: { role: true } } } });
		if (page) {
			const allowed = new Set(page.roles.map((r) => r.role.name));
			const tokenRole = (token as any).role as string | undefined;
			if (!tokenRole || !allowed.has(tokenRole)) {
				return new NextResponse("Forbidden", { status: 403 });
			}
		}
	} catch {}

	return NextResponse.next();
}

export const config = {
	matcher: ["/app/(auth)/(.*)"],
};


