// Deutsch: Admin-API für SAML-Konfiguration (GET/POST)
// English: Admin API for SAML configuration (GET/POST)

import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { ok, err } from "@/lib/apiResponse";
import { z } from "zod";

async function requireAdmin() {
	const session = await getServerSession(authOptions);
	if ((session as any)?.user?.role !== "admin") return null;
	return session;
}

export async function GET() {
	const cfg = await prisma.sAMLConfig.findUnique({ where: { id: 1 } });
	return ok(cfg ?? { enabled: false });
}

export async function POST(request: NextRequest) {
	const session = await requireAdmin();
	if (!session) return err("UNAUTHORIZED", { status: 401 });
	const schema = z.object({
		enabled: z.boolean().optional(),
		entrypoint: z.string().url().optional().nullable(),
		issuer: z.string().min(1).optional().nullable(),
		cert: z.string().optional().nullable(),
		groupMapping: z.string().optional().nullable(), // JSON-String
	}).strict();
	const body = await request.json();
	const parsed = schema.safeParse(body);
	if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });

	const data = parsed.data;
	// Validate groupMapping JSON if provided
	if (data.groupMapping) {
		try { JSON.parse(data.groupMapping); } catch { return err("INVALID_GROUP_MAPPING", { status: 400 }); }
	}

	const up = await prisma.sAMLConfig.upsert({
		where: { id: 1 },
		create: { id: 1, enabled: !!data.enabled, entrypoint: data.entrypoint ?? null, issuer: data.issuer ?? null, cert: data.cert ?? null, groupMapping: data.groupMapping ?? null },
		update: { enabled: data.enabled ?? undefined, entrypoint: data.entrypoint ?? undefined, issuer: data.issuer ?? undefined, cert: data.cert ?? undefined, groupMapping: data.groupMapping ?? undefined },
	});
	return ok(up);
}



