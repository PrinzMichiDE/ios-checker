// Deutsch: Admin-API für Benutzer- und Rollenverwaltung
// English: Admin API for user and role management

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
    const users = await prisma.user.findMany({
        select: {
            id: true,
            username: true,
            role: true,
            userRoles: { include: { role: true } },
        },
    });
    return ok(users.map(u => ({ id: u.id, username: u.username, role: u.role, roles: u.userRoles.map(ur => ur.role.name) })));
}

export async function POST(request: NextRequest) {
    const session = await requireAdmin(request);
    if (!session) return err("UNAUTHORIZED", { status: 401 });
    const schema = z.object({ username: z.string().min(3), password: z.string().min(12), role: z.string().default("mitarbeiter") }).strict();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
    const bcrypt = (await import("bcrypt")).default;
    const password = await bcrypt.hash(parsed.data.password, 12);
    const user = await prisma.user.create({ data: { username: parsed.data.username, password, role: parsed.data.role } });
    return ok({ id: user.id, username: user.username, role: user.role });
}

export async function PATCH(request: NextRequest) {
    const session = await requireAdmin(request);
    if (!session) return err("UNAUTHORIZED", { status: 401 });
    const schema = z.object({ id: z.number().int(), role: z.string().optional(), password: z.string().min(12).optional() }).strict();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
    const updates: any = {};
    if (parsed.data.role) updates.role = parsed.data.role;
    if (parsed.data.password) {
        const bcrypt = (await import("bcrypt")).default;
        updates.password = await bcrypt.hash(parsed.data.password, 12);
    }
    const user = await prisma.user.update({ where: { id: parsed.data.id }, data: updates, select: { id: true, username: true, role: true } });
    return ok(user);
}

export async function DELETE(request: NextRequest) {
    const session = await requireAdmin(request);
    if (!session) return err("UNAUTHORIZED", { status: 401 });
    const schema = z.object({ id: z.number().int() }).strict();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
    await prisma.user.delete({ where: { id: parsed.data.id } });
    return ok({ deleted: true });
}


