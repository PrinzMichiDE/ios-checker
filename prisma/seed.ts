// Deutsch: Seed-Skript für einen Test-Benutzer (Basic Auth)
// English: Seed script for a test user (Basic Auth)

import { PrismaClient } from "@/generated/prisma";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
	const passwordHash = await bcrypt.hash("ChangeMe!123456", 12);
	await prisma.user.upsert({
		where: { username: "testuser" },
		create: { username: "testuser", password: passwordHash, role: "fuehrungskraft" },
		update: { password: passwordHash },
	});
	console.log("Seeded user: testuser / ChangeMe!123456");
}

main().finally(async () => {
	await prisma.$disconnect();
});



