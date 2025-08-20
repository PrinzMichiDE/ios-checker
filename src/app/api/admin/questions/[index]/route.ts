// Deutsch: Einzelne Frage bearbeiten/löschen im globalen Katalog (kein catalogId)
// English: Edit/delete single question in the global catalog (no catalogId)

import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { decryptAesGcm, encryptAesGcm } from "@/lib/crypto";
import { createHash } from "crypto";
import { z } from "zod";
import { ok, err } from "@/lib/apiResponse";

function sha256Hex(s: string) { return createHash("sha256").update(s).digest("hex"); }

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if ((session as any)?.user?.role !== "admin") return null;
  return session;
}

const questionSchema = z.object({
  question: z.string().min(3),
  options: z.array(z.string()).min(2),
  type: z.enum(["single","multiple"]),
  correct: z.array(z.number().int().nonnegative()),
  explanation: z.string().optional(),
  difficulty: z.enum(["easy", "medium", "hard"]).optional(),
}).strict();

export async function PUT(request: NextRequest, { params }: { params: Promise<{ index: string }> }) {
  const session = await requireAdmin();
  if (!session) return err("UNAUTHORIZED", { status: 401 });

  const { index: indexParam } = await params;
  const index = Number(indexParam);
  if (!Number.isInteger(index) || index < 0) return err("INVALID_PARAMS", { status: 400 });

  const body = await request.json();
  const parsed = questionSchema.safeParse(body);
  if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });

  const cat = await prisma.fragenkatalog.findFirst({ orderBy: { erstellungsdatum: "desc" } });
  if (!cat) return err("CATALOG_NOT_FOUND", { status: 404 });

  let payload: any = { title: "", description: "", questions: [] };
  try {
    const raw = cat.fragen as any;
    if (process.env.ENCRYPTION_KEY) {
      const decrypted = await decryptAesGcm(raw, process.env.ENCRYPTION_KEY);
      payload = JSON.parse(decrypted);
    } else {
      payload = typeof raw === 'string' ? JSON.parse(raw) : raw;
    }
  } catch {
    return err("CATALOG_PARSE_ERROR", { status: 500 });
  }

  if (!Array.isArray(payload.questions) || index >= payload.questions.length) {
    return err("QUESTION_INDEX_OUT_OF_RANGE", { status: 400 });
  }

  const nextPayload = { ...payload, questions: payload.questions.map((q: any, i: number) => i === index ? parsed.data : q) };
  const plaintext = JSON.stringify(nextPayload);
  const encrypted = process.env.ENCRYPTION_KEY ? await encryptAesGcm(plaintext, process.env.ENCRYPTION_KEY) : plaintext;
  const hash = sha256Hex(plaintext);
  const updated = await prisma.fragenkatalog.update({ where: { id: cat.id }, data: { fragen: encrypted, hash } });
  return ok({ id: updated.id, hash, count: nextPayload.questions.length });
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ index: string }> }) {
  const session = await requireAdmin();
  if (!session) return err("UNAUTHORIZED", { status: 401 });
  
  const { index: indexParam } = await params;
  const index = Number(indexParam);
  if (!Number.isInteger(index) || index < 0) return err("INVALID_PARAMS", { status: 400 });

  const cat = await prisma.fragenkatalog.findFirst({ orderBy: { erstellungsdatum: "desc" } });
  if (!cat) return err("CATALOG_NOT_FOUND", { status: 404 });

  let payload: any = { title: "", description: "", questions: [] };
  try {
    const raw = cat.fragen as any;
    if (process.env.ENCRYPTION_KEY) {
      const decrypted = await decryptAesGcm(raw, process.env.ENCRYPTION_KEY);
      payload = JSON.parse(decrypted);
    } else {
      payload = typeof raw === 'string' ? JSON.parse(raw) : raw;
    }
  } catch {
    return err("CATALOG_PARSE_ERROR", { status: 500 });
  }

  if (!Array.isArray(payload.questions) || index >= payload.questions.length) {
    return err("QUESTION_INDEX_OUT_OF_RANGE", { status: 400 });
  }

  const nextPayload = { ...payload, questions: payload.questions.filter((_: any, i: number) => i !== index) };
  const plaintext = JSON.stringify(nextPayload);
  const encrypted = process.env.ENCRYPTION_KEY ? await encryptAesGcm(plaintext, process.env.ENCRYPTION_KEY) : plaintext;
  const hash = sha256Hex(plaintext);
  const updated = await prisma.fragenkatalog.update({ where: { id: cat.id }, data: { fragen: encrypted, hash } });
  return ok({ id: updated.id, hash, count: nextPayload.questions.length });
}


