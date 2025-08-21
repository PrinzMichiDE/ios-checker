// Deutsch: Rollen zuweisen/entziehen an Nutzer oder Gruppen
// English: Assign/remove roles to users or groups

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

const schema = z.object({
  roleName: z.string().min(1),
  targetType: z.enum(["user","group"]),
  targetId: z.number().int(),
  action: z.enum(["add","remove"]).default("add"),
}).strict();

export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (!session) return err("UNAUTHORIZED", { status: 401 });
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });

  const role = await prisma.role.findUnique({ where: { name: parsed.data.roleName } });
  if (!role) return err("ROLE_NOT_FOUND", { status: 404 });

  if (parsed.data.targetType === "user") {
    if (parsed.data.action === "add") {
      await prisma.userRole.upsert({ where: { userId_roleId: { userId: parsed.data.targetId, roleId: role.id } }, create: { userId: parsed.data.targetId, roleId: role.id }, update: {} });
    } else {
      await prisma.userRole.delete({ where: { userId_roleId: { userId: parsed.data.targetId, roleId: role.id } } }).catch(()=>{});
    }
  } else {
    if (parsed.data.action === "add") {
      await prisma.groupRole.upsert({ where: { groupId_roleId: { groupId: parsed.data.targetId, roleId: role.id } }, create: { groupId: parsed.data.targetId, roleId: role.id }, update: {} });
    } else {
      await prisma.groupRole.delete({ where: { groupId_roleId: { groupId: parsed.data.targetId, roleId: role.id } } }).catch(()=>{});
    }
  }

  return ok({ success: true });
}



