// Deutsch: Admin-API für Seitenzugriffsrechte (welche Rollen dürfen welche Pfade)
// English: Admin API for page access rights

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
    const list = await prisma.pageAccess.findMany({
        include: { roles: { include: { role: true } } },
    });
    return ok(list.map((p) => ({ id: p.id, path: p.path, roles: p.roles.map((r) => r.role.name) })));
}

export async function POST(request: NextRequest) {
    const session = await requireAdmin(request);
    if (!session) return err("UNAUTHORIZED", { status: 401 });
    const schema = z.object({ path: z.string().min(1), roles: z.array(z.string().min(1)).min(0) }).strict();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });

    const page = await prisma.pageAccess.upsert({ where: { path: parsed.data.path }, create: { path: parsed.data.path }, update: {} });
    // Reset roles
    await prisma.pageAccessRole.deleteMany({ where: { pageAccessId: page.id } });
    // Connect new
    for (const roleName of parsed.data.roles) {
        const role = await prisma.role.findUnique({ where: { name: roleName } });
        if (role) {
            await prisma.pageAccessRole.create({ data: { pageAccessId: page.id, roleId: role.id } });
        }
    }
    const updated = await prisma.pageAccess.findUnique({ where: { id: page.id }, include: { roles: { include: { role: true } } } });
    return ok({ id: updated?.id, path: updated?.path, roles: updated?.roles.map((r) => r.role.name) });
}

export async function DELETE(request: NextRequest) {
    const session = await requireAdmin(request);
    if (!session) return err("UNAUTHORIZED", { status: 401 });
    const schema = z.object({ path: z.string().min(1) }).strict();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
    await prisma.pageAccess.delete({ where: { path: parsed.data.path } }).catch(()=>{});
    return ok({ deleted: true });
}


