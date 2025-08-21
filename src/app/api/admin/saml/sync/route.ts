// Deutsch: SAML-Gruppen-Sync (Stub) – mapped Gruppen aus SAMLConfig.groupMapping
// English: SAML group sync (stub) – maps groups from SAMLConfig.groupMapping

import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { ok, err } from "@/lib/apiResponse";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if ((session as any)?.user?.role !== "admin") return err("UNAUTHORIZED", { status: 401 });

  // Stub: liest Mapping, führt keine IdP-Abfrage durch, sondern gibt Mapping zurück
  const cfg = await prisma.sAMLConfig.findUnique({ where: { id: 1 } });
  let mapping: Record<string,string> = {};
  try { if (cfg?.groupMapping) mapping = JSON.parse(cfg.groupMapping); } catch {}

  return ok({ executed: true, groupsMapped: Object.keys(mapping).length, mapping });
}



