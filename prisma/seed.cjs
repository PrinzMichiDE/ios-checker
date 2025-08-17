// CommonJS seed script to avoid ESM loader issues on Windows
const { PrismaClient } = require("../src/generated/prisma");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Benutzer für Dashboard-Testing...");

  // Mitarbeiter
  const mitarbeiterPassword = await bcrypt.hash("ChangeMe!123456", 12);
  await prisma.user.upsert({
    where: { username: "testuser2" },
    create: { username: "testuser2", password: mitarbeiterPassword, role: "mitarbeiter" },
    update: { password: mitarbeiterPassword, role: "mitarbeiter" },
  });
  console.log("✅ Mitarbeiter erstellt: testuser2 / ChangeMe!123456");

  // Führungskraft
  const fuehrungskraftPassword = await bcrypt.hash("Fuehrung!123456", 12);
  await prisma.user.upsert({
    where: { username: "fuehrungskraft" },
    create: { username: "fuehrungskraft", password: fuehrungskraftPassword, role: "fuehrungskraft" },
    update: { password: fuehrungskraftPassword, role: "fuehrungskraft" },
  });
  console.log("✅ Führungskraft erstellt: fuehrungskraft / Fuehrung!123456");

  // ISO-Auditor
  const isoAuditorPassword = await bcrypt.hash("Auditor!123456", 12);
  await prisma.user.upsert({
    where: { username: "iso-auditor" },
    create: { username: "iso-auditor", password: isoAuditorPassword, role: "iso-auditor" },
    update: { password: isoAuditorPassword, role: "iso-auditor" },
  });
  console.log("✅ ISO-Auditor erstellt: iso-auditor / Auditor!123456");

  console.log("\n🎯 Dashboard-Testing Benutzer:");
  console.log("  - Mitarbeiter: testuser2 / ChangeMe!123456");
  console.log("  - Führungskraft: fuehrungskraft / Fuehrung!123456");
  console.log("  - ISO-Auditor: iso-auditor / Auditor!123456");
}

main().finally(async () => {
  await prisma.$disconnect();
});


