// Deutsch: Seed-Skript für einen Test-Benutzer (Basic Auth)
// English: Seed script for a test user (Basic Auth)

import { PrismaClient } from "@/generated/prisma";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
	const passwordHash = await bcrypt.hash("ChangeMe!123456", 12);

	// Default Rollen
	const adminRole = await prisma.role.upsert({
		where: { name: "admin" },
		create: { name: "admin" },
		update: {},
	});
	await prisma.role.upsert({ where: { name: "mitarbeiter" }, create: { name: "mitarbeiter" }, update: {} });
	await prisma.role.upsert({ where: { name: "fuehrungskraft" }, create: { name: "fuehrungskraft" }, update: {} });
	await prisma.role.upsert({ where: { name: "iso-auditor" }, create: { name: "iso-auditor" }, update: {} });

	// Default Admin
	const adminUser = await prisma.user.upsert({
		where: { username: "admin" },
		create: { username: "admin", password: passwordHash, role: "admin" },
		update: { password: passwordHash },
	});
	await prisma.userRole.upsert({
		where: { userId_roleId: { userId: adminUser.id, roleId: adminRole.id } },
		create: { userId: adminUser.id, roleId: adminRole.id },
		update: {},
	});

	// Beispielseite: Admin Bereich
	const page = await prisma.pageAccess.upsert({
		where: { path: "/admin" },
		create: { path: "/admin" },
		update: {},
	});
	await prisma.pageAccessRole.upsert({
		where: { pageAccessId_roleId: { pageAccessId: page.id, roleId: adminRole.id } },
		create: { pageAccessId: page.id, roleId: adminRole.id },
		update: {},
	});

	console.log("Seeded default admin: admin / ChangeMe!123456");
}

main().finally(async () => {
	await prisma.$disconnect();
});



