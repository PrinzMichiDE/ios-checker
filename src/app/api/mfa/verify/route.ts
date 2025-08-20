// Deutsch: Verifiziert MFA (TOTP) und setzt mfaVerified im JWT
// English: Verifies MFA (TOTP) and sets mfaVerified in JWT

import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { z } from "zod";
import { ok, err } from "@/lib/apiResponse";
import { checkRateLimit, rateLimitKeyParts } from "@/lib/rateLimit";
import { totp } from "otplib";

export async function POST(request: NextRequest) {
	try {
		const session = await getServerSession(authOptions);
		if (!session?.user) {
			return err("UNAUTHORIZED", { status: 401 });
		}

		// Rate Limit per user
		const rl = checkRateLimit(rateLimitKeyParts(["mfa-verify", session.user.name ?? "anon"]));
		if (!rl.allowed) {
			return err("RATE_LIMITED", { status: 429, meta: { resetAt: rl.resetAt } });
		}

		const schema = z.object({ code: z.string().regex(/^\d{6}$/) }).strict();
		const body = await request.json();
		const parsed = schema.safeParse(body);
		if (!parsed.success) {
			return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
		}

		const userSecret = process.env.MFA_DEMO_SECRET || "DEMO-SECRET-1234567890123456";
		const isValid = totp.check(parsed.data.code, userSecret);
		if (!isValid) {
			return err("MFA_INVALID", { status: 400 });
		}

		// Setze httpOnly-Cookie als MFA-Flag (Workaround)
		const response = ok({ verified: true });
		response.cookies.set("mfa_verified", "1", {
			httpOnly: true,
			secure: true,
			sameSite: "strict",
			path: "/",
			maxAge: 60 * 60,
		});
		return response;
	} catch (error) {
		if (error instanceof Error) return err("INTERNAL_ERROR", { status: 500, details: error.message });
		return err("INTERNAL_ERROR", { status: 500 });
	}
}


