// Deutsch: Admin-API zum Hinzufügen/Aktualisieren von Fragenkatalogen (Bearer oder RBAC-Session)
// English: Admin API to add/update question catalogs (Bearer or RBAC session)

import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prismaClient";
import { encryptAesGcm } from "@/lib/crypto";
import { createHash } from "crypto";
import { z } from "zod";
import { ok, err } from "@/lib/apiResponse";
import { checkRateLimit, rateLimitKeyParts } from "@/lib/rateLimit";
import { assertRole } from "@/lib/rbac";

const questionSchema = z.object({
    id: z.number().int().positive().optional(),
    question: z.string().min(3),
    options: z.array(z.string()).min(2),
    type: z.enum(["single", "multiple"]),
    correct: z.array(z.number().int().nonnegative()),
    explanation: z.string().optional(),
    difficulty: z.enum(["easy", "medium", "hard"]).optional()
});

const bodySchema = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    mode: z.enum(["append", "replace"]).default("append"),
    questions: z.array(questionSchema).min(1),
}).strict();

function computeSha256Hex(input: string): string {
    return createHash("sha256").update(input).digest("hex");
}

async function authorizeRequest(request: NextRequest) {
    // 1) Bearer Token
    const authz = request.headers.get("authorization") || "";
    const token = authz.startsWith("Bearer ") ? authz.slice(7) : null;
    const adminToken = process.env.API_ADMIN_TOKEN || "";
    if (token && adminToken && token === adminToken) {
        return { via: "bearer", userId: "api-admin" } as const;
    }

    // 2) RBAC Session
    const session = await getServerSession(authOptions);
    if (!session?.user) return null;
    const guard = assertRole((session.user as any).role, ["fuehrungskraft", "iso-auditor", "admin"]);
    if (!guard.allowed) return null;
    return { via: "session", userId: session.user.name || "unknown" } as const;
}

// GET: Alle Fragen aus dem globalen Katalog abrufen
export async function GET(request: NextRequest) {
    try {
        // Authz
        const auth = await authorizeRequest(request);
        if (!auth) return err("UNAUTHORIZED", { status: 401 });

        // Rate limit
        const clientIp = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "ip:unknown";
        const rl = checkRateLimit(rateLimitKeyParts(["admin-questions", clientIp, auth.userId]));
        if (!rl.allowed) return err("RATE_LIMITED", { status: 429, meta: { resetAt: rl.resetAt } });

        // Lade den neuesten Katalog
        const latest = await prisma.fragenkatalog.findFirst({ 
            orderBy: { erstellungsdatum: "desc" } 
        });

        if (!latest?.fragen) {
            return ok({ questions: [] });
        }

        // Versuche die Fragen zu entschlüsseln
        let questions = [];
        try {
            if (process.env.ENCRYPTION_KEY) {
                try {
                    const { decryptAesGcm } = await import("@/lib/crypto");
                    const decrypted = await decryptAesGcm(latest.fragen as any, process.env.ENCRYPTION_KEY!);
                    const parsed = JSON.parse(decrypted);
                    questions = parsed.questions || [];
                } catch {
                    // Fallback: Versuche direkt zu parsen
                    const parsed = JSON.parse(latest.fragen as any);
                    questions = parsed.questions || [];
                }
            } else {
                const parsed = JSON.parse(latest.fragen as any);
                questions = parsed.questions || [];
            }
        } catch {
            questions = [];
        }

        return ok({ questions });

    } catch (error) {
        console.error("GET /api/admin/questions error:", error);
        return err("INTERNAL_ERROR", { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        // Authz
        const auth = await authorizeRequest(request);
        if (!auth) return err("UNAUTHORIZED", { status: 401 });

        // Rate limit (key by source)
        const clientIp = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "ip:unknown";
        const rl = checkRateLimit(rateLimitKeyParts(["admin-questions", clientIp, auth.userId]));
        if (!rl.allowed) return err("RATE_LIMITED", { status: 429, meta: { resetAt: rl.resetAt } });

        // Validate
        const json = await request.json();
        const parsed = bodySchema.safeParse(json);
        if (!parsed.success) return err("INVALID_REQUEST", { status: 400, details: parsed.error.flatten() });
        const { questions, mode, title, description } = parsed.data;

        // Load latest catalog
        const latest = await prisma.fragenkatalog.findFirst({ orderBy: { erstellungsdatum: "desc" } });
        let existing: any = { title: "", description: "", questions: [] as any[] };

        if (latest?.fragen) {
            try {
                if (process.env.ENCRYPTION_KEY) {
                    // Try decrypt then parse
                    const decrypted = await (async () => {
                        try {
                            const { decryptAesGcm } = await import("@/lib/crypto");
                            return await decryptAesGcm(latest.fragen as any, process.env.ENCRYPTION_KEY!);
                        } catch {
                            return null;
                        }
                    })();
                    if (decrypted) existing = JSON.parse(decrypted);
                    else existing = JSON.parse(latest.fragen as any);
                } else {
                    existing = JSON.parse(latest.fragen as any);
                }
            } catch {
                existing = { title: "", description: "", questions: [] };
            }
        }

        // Merge/replace
        const nextPayload = {
            title: title ?? existing.title ?? "",
            description: description ?? existing.description ?? "",
            questions: mode === "replace" ? questions : [...(existing.questions || []), ...questions],
        };

        // Encrypt and save
        const encrypted = process.env.ENCRYPTION_KEY 
            ? await encryptAesGcm(JSON.stringify(nextPayload), process.env.ENCRYPTION_KEY)
            : JSON.stringify(nextPayload);

        const catalog = await prisma.fragenkatalog.create({
            data: {
                erstellungsdatum: new Date(),
                fragen: encrypted,
                hash: computeSha256Hex(JSON.stringify(nextPayload)),
            }
        });

        return ok({ 
            catalogId: catalog.id,
            questionCount: nextPayload.questions.length,
            mode,
            added: questions.length
        });

    } catch (error) {
        console.error("POST /api/admin/questions error:", error);
        return err("INTERNAL_ERROR", { status: 500 });
    }
}


