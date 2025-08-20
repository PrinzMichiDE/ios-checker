// Deutsch: Admin-API für Rollenverwaltung
// English: Admin API for role management

import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { ok, err } from "@/lib/apiResponse";
import { z } from "zod";

async function requireAdmin(request: NextRequest) {
    const session = await getServerSession(authOptions);
    const isAdmin = (session as any)?.user?.role === "admin";
    if (!isAdmin) return null;
    return session;
}

export async function GET() {
    const roles = await prisma.role.findMany({ select: { id: true, name: true } });
    return ok(roles);
}

export async function POST(request: NextRequest) {
    const session = await requireAdmin(request);
    if (!session) return err("UNAUTHORIZED", { status: 401 });
    const schema = z.object({ name: z.string().min(2) }).strict();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
    const role = await prisma.role.create({ data: { name: parsed.data.name } });
    return ok(role);
}

export async function DELETE(request: NextRequest) {
    const session = await requireAdmin(request);
    if (!session) return err("UNAUTHORIZED", { status: 401 });
    const schema = z.object({ id: z.number().int() }).strict();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
    await prisma.role.delete({ where: { id: parsed.data.id } });
    return ok({ deleted: true });
}


