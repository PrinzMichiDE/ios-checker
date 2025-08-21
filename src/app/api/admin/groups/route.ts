// Deutsch: Admin-API für Gruppen (Liste, anlegen, löschen)
// English: Admin API for groups (list, create, delete)

import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { ok, err } from "@/lib/apiResponse";
import { z } from "zod";

async function requireAdmin(request: NextRequest) {
	const session = await getServerSession(authOptions);
	if ((session as any)?.user?.role !== "admin") return null;
	return session;
}

export async function GET() {
	const groups = await prisma.group.findMany({
		include: { members: { include: { user: { select: { id: true, username: true, role: true } } } }, roles: { include: { role: true } } },
	});
	return ok(groups.map(g => ({ id: g.id, name: g.name, members: g.members.map(m => m.user), roles: g.roles.map(r => r.role.name) })));
}

export async function POST(request: NextRequest) {
	const session = await requireAdmin(request);
	if (!session) return err("UNAUTHORIZED", { status: 401 });
	const schema = z.object({ name: z.string().min(2) }).strict();
	const body = await request.json();
	const parsed = schema.safeParse(body);
	if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
	const group = await prisma.group.create({ data: { name: parsed.data.name } });
	return ok(group);
}

export async function DELETE(request: NextRequest) {
	const session = await requireAdmin(request);
	if (!session) return err("UNAUTHORIZED", { status: 401 });
	const schema = z.object({ id: z.number().int() }).strict();
	const body = await request.json();
	const parsed = schema.safeParse(body);
	if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
	await prisma.group.delete({ where: { id: parsed.data.id } });
	return ok({ deleted: true });
}



