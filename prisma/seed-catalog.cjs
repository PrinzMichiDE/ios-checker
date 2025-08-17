// Deutsch/English: Seed-Skript für Demo-Fragenkatalog
const { PrismaClient } = require('../src/generated/prisma');
const crypto = require('crypto');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Demo-Fragenkatalog...');

  // Demo-Fragen erstellen
  const demoQuestions = {
    questions: [
      {
        id: 1,
        question: "Was ist der Zweck der ISO 27001?",
        type: "single",
        options: [
          "Qualitätsmanagement",
          "Informationssicherheit",
          "Umweltmanagement",
          "Arbeitsschutz"
        ],
        correct: [1],
        explanation: "ISO 27001 ist der internationale Standard für Informationssicherheits-Managementsysteme (ISMS)."
      },
      {
        id: 2,
        question: "Welche der folgenden Maßnahmen gehören zur Informationssicherheit?",
        type: "multiple",
        options: [
          "Verschlüsselung sensibler Daten",
          "Regelmäßige Backups",
          "Zugriffskontrollen",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Maßnahmen sind wichtige Bestandteile der Informationssicherheit."
      },
      {
        id: 3,
        question: "Was bedeutet 'Need-to-Know' im Kontext der Informationssicherheit?",
        type: "single",
        options: [
          "Jeder Mitarbeiter hat Zugriff auf alle Informationen",
          "Nur berechtigte Personen erhalten Zugriff auf relevante Informationen",
          "Informationen werden öffentlich geteilt",
          "Zugriff wird nie verweigert"
        ],
        correct: [1],
        explanation: "Das Need-to-Know-Prinzip bedeutet, dass nur berechtigte Personen Zugriff auf relevante Informationen erhalten."
      }
    ]
  };

  // Fragen verschlüsseln (simuliert)
  const encryptedQuestions = JSON.stringify(demoQuestions);
  
  // Hash für Integrität erstellen
  const hash = crypto.createHash('sha256').update(encryptedQuestions).digest('hex');

  // Fragenkatalog in Datenbank speichern
  const fragenkatalog = await prisma.fragenkatalog.create({
    data: {
      fragen: encryptedQuestions,
      hash: hash
    }
  });

  console.log(`✅ Demo-Fragenkatalog erstellt mit ID: ${fragenkatalog.id}`);
  console.log(`📝 ${demoQuestions.questions.length} Fragen hinzugefügt`);
}

main()
  .catch((e) => {
    console.error('❌ Fehler beim Seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
