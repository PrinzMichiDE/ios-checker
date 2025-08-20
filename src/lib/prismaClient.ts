// Deutsch: Prisma Client Singleton (verhindert multiple Instanzen im Dev)
// English: Prisma Client singleton (prevents multiple instances in dev)

import { PrismaClient } from "@/generated/prisma";

declare global {
	// eslint-disable-next-line no-var
	var __prismaClient__: PrismaClient | undefined;
}

const prismaClient = globalThis.__prismaClient__ ?? new PrismaClient({
	log: ["warn", "error"],
	datasources: {
		db: { url: process.env.DATABASE_URL },
	},
});

if (process.env.NODE_ENV !== "production") {
	globalThis.__prismaClient__ = prismaClient;
}

export default prismaClient;



