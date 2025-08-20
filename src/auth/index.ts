// Deutsch: NextAuth v4 Konfiguration (authOptions) mit Azure Entra ID und optional Credentials-Provider
// English: NextAuth v4 configuration (authOptions) with Azure Entra ID and optional Credentials Provider

import type { NextAuthOptions, DefaultSession } from "next-auth";
import AzureAD from "next-auth/providers/azure-ad";
import Credentials from "next-auth/providers/credentials";
import prisma from "@/lib/prismaClient";
import bcrypt from "bcrypt";
import { z } from "zod";
import { checkRateLimit, rateLimitKeyParts } from "@/lib/rateLimit";

const isBasicEnabled = process.env.AUTH_BASIC_ENABLED === "true";
const demoUsername = process.env.BASIC_AUTH_USERNAME ?? "";
const demoPassword = process.env.BASIC_AUTH_PASSWORD ?? "";

export const authOptions: NextAuthOptions = {
	providers: [
		// Azure AD nur aktivieren, wenn Client-ID gesetzt ist
		...(process.env.AZURE_AD_CLIENT_ID
			? [
				AzureAD({
					clientId: process.env.AZURE_AD_CLIENT_ID,
					clientSecret: process.env.AZURE_AD_CLIENT_SECRET ?? "",
					tenantId: process.env.AZURE_AD_TENANT_ID ?? "common",
				}),
			]
			: []),
		// Basic Auth aktivieren, wenn konfiguriert
		...(isBasicEnabled
			? [
				Credentials({
					name: "Basic Auth",
					credentials: { 
						username: { label: "Username", type: "text" }, 
						password: { label: "Password", type: "password" } 
					},
					async authorize(credentials) {
						const schema = z.object({ 
							username: z.string().min(1), 
							password: z.string()
								.min(12)
								.regex(/[A-Z]/, "MISSING_UPPERCASE")
								.regex(/[a-z]/, "MISSING_LOWERCASE")
								.regex(/\d/, "MISSING_DIGIT")
								.regex(/[^A-Za-z0-9]/, "MISSING_SPECIAL")
						});
						const parsed = schema.safeParse(credentials);
						if (!parsed.success) return null;
						const { username, password } = parsed.data;

						// Rate-Limit Login-Versuche (Username-gebunden)
						const rl = checkRateLimit(rateLimitKeyParts([
							"login",
							username,
						]));
						if (!rl.allowed) {
							return null;
						}
						
						// Deutsch: Optionaler .env-Kurzschluss für Demo/Tests
						// English: Optional .env short-circuit for demo/tests
						if (demoUsername && demoPassword && username === demoUsername && password === demoPassword) {
							return { id: "env-user", name: demoUsername, role: "fuehrungskraft" } as any;
						}
						
						// Datenbank-Abfrage
						try {
							const user = await prisma.user.findUnique({ where: { username } });
							if (!user) return null;
							const ok = await bcrypt.compare(password, user.password);
							if (!ok) return null;
							return { id: String(user.id), name: user.username, role: user.role } as any;
						} catch (error) {
							console.error("Auth error:", error);
							return null;
						}
					},
				}),
			]
			: []),
	],
	secret: process.env.NEXTAUTH_SECRET,
	session: { strategy: "jwt" },
	pages: { signIn: "/login" },
	callbacks: {
		async jwt({ token, account, user }) {
			if (user && (user as any).role) (token as any).role = (user as any).role;
			if (account?.provider) (token as any).authType = account.provider === "credentials" ? "basic" : "oauth";
			(token as any).role = (token as any).role ?? "mitarbeiter";
			// MFA-Flag initialisieren (für Demo default=false)
			(token as any).mfaVerified = (token as any).mfaVerified ?? false;
			return token;
		},
		async session({ session, token }) {
			(session.user as DefaultSession["user"] & { role?: string }).role = (token as any).role;
			(session as any).authType = (token as any).authType ?? "oauth";
			(session as any).mfaVerified = (token as any).mfaVerified ?? false;
			return session;
		},

	},
};


