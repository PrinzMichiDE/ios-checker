// Deutsch: Mitglieder einer Gruppe verwalten (hinzufügen/entfernen)
// English: Manage group members (add/remove)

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

export async function POST(request: NextRequest, { params }: { params: Promise<{ groupId: string }> }) {
  const session = await requireAdmin(request);
  if (!session) return err("UNAUTHORIZED", { status: 401 });
  const schema = z.object({ userId: z.number().int() }).strict();
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
  
  const { groupId: groupIdParam } = await params;
  const groupId = Number(groupIdParam);
  await prisma.groupMember.upsert({ where: { groupId_userId: { groupId, userId: parsed.data.userId } }, create: { groupId, userId: parsed.data.userId }, update: {} });
  return ok({ added: true });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ groupId: string }> }) {
  const session = await requireAdmin(request);
  if (!session) return err("UNAUTHORIZED", { status: 401 });
  const schema = z.object({ userId: z.number().int() }).strict();
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
  
  const { groupId: groupIdParam } = await params;
  const groupId = Number(groupIdParam);
  await prisma.groupMember.delete({ where: { groupId_userId: { groupId, userId: parsed.data.userId } } });
  return ok({ removed: true });
}


