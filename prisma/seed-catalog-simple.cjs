// Deutsch/English: Erweiterter Seed-Skript für Demo-Fragenkatalog mit 25 Fragen
const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding erweiterten Demo-Fragenkatalog...');

  // Demo-Fragen erstellen (unverschlüsselt für Tests)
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
      },
      {
        id: 4,
        question: "Was ist ein 'Social Engineering' Angriff?",
        type: "single",
        options: [
          "Ein technischer Angriff auf Computer",
          "Manipulation von Menschen zur Preisgabe sensibler Informationen",
          "Ein physischer Einbruch",
          "Ein Virus-Angriff"
        ],
        correct: [1],
        explanation: "Social Engineering nutzt menschliche Schwächen aus, um an sensible Informationen zu gelangen."
      },
      {
        id: 5,
        question: "Welche Passwort-Richtlinien sind sicher?",
        type: "multiple",
        options: [
          "Mindestens 12 Zeichen",
          "Kombination aus Groß- und Kleinbuchstaben",
          "Verwendung von Sonderzeichen",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Richtlinien tragen zur Passwort-Sicherheit bei."
      },
      {
        id: 6,
        question: "Was ist der Zweck von Firewalls?",
        type: "single",
        options: [
          "Nur Viren zu blockieren",
          "Netzwerkverkehr zu überwachen und zu filtern",
          "Passwörter zu speichern",
          "Backups zu erstellen"
        ],
        correct: [1],
        explanation: "Firewalls überwachen und filtern den Netzwerkverkehr basierend auf Sicherheitsregeln."
      },
      {
        id: 7,
        question: "Was bedeutet 'Verschlüsselung' im Kontext der Datensicherheit?",
        type: "single",
        options: [
          "Daten zu löschen",
          "Daten in einen unlesbaren Code umzuwandeln",
          "Daten zu komprimieren",
          "Daten zu kopieren"
        ],
        correct: [1],
        explanation: "Verschlüsselung wandelt Daten in einen unlesbaren Code um, der nur mit dem richtigen Schlüssel entschlüsselt werden kann."
      },
      {
        id: 8,
        question: "Welche Arten von Malware gibt es?",
        type: "multiple",
        options: [
          "Viren",
          "Trojaner",
          "Würmer",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten sind verschiedene Arten von Malware."
      },
      {
        id: 9,
        question: "Was ist ein 'Phishing' Angriff?",
        type: "single",
        options: [
          "Ein Angriff mit Fischen",
          "Versuch, durch gefälschte E-Mails an sensible Daten zu gelangen",
          "Ein physischer Einbruch",
          "Ein Virus-Angriff"
        ],
        correct: [1],
        explanation: "Phishing versucht, durch gefälschte E-Mails oder Websites an sensible Daten zu gelangen."
      },
      {
        id: 10,
        question: "Warum sind regelmäßige Updates wichtig?",
        type: "multiple",
        options: [
          "Neue Features zu erhalten",
          "Sicherheitslücken zu schließen",
          "Performance zu verbessern",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Gründe machen regelmäßige Updates wichtig."
      },
      {
        id: 11,
        question: "Was ist ein 'Zero-Day' Exploit?",
        type: "single",
        options: [
          "Ein Angriff am ersten Tag des Monats",
          "Ein Angriff, der eine unbekannte Sicherheitslücke ausnutzt",
          "Ein Angriff um Mitternacht",
          "Ein Angriff mit dem Namen 'Zero'"
        ],
        correct: [1],
        explanation: "Ein Zero-Day Exploit nutzt eine Sicherheitslücke aus, bevor sie bekannt und gepatcht ist."
      },
      {
        id: 12,
        question: "Welche Maßnahmen schützen vor Ransomware?",
        type: "multiple",
        options: [
          "Regelmäßige Backups",
          "Aktuelle Antivirensoftware",
          "Vorsicht bei E-Mail-Anhängen",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Maßnahmen tragen zum Schutz vor Ransomware bei."
      },
      {
        id: 13,
        question: "Was ist 'Zwei-Faktor-Authentifizierung'?",
        type: "single",
        options: [
          "Zwei Passwörter verwenden",
          "Passwort + zusätzlicher Faktor (z.B. SMS-Code)",
          "Zwei Benutzernamen verwenden",
          "Zwei E-Mail-Adressen verwenden"
        ],
        correct: [1],
        explanation: "Zwei-Faktor-Authentifizierung kombiniert etwas, das man weiß (Passwort) mit etwas, das man hat (z.B. SMS-Code)."
      },
      {
        id: 14,
        question: "Was bedeutet 'BYOD' im Kontext der IT-Sicherheit?",
        type: "single",
        options: [
          "Bring Your Own Device",
          "Buy Your Own Device",
          "Build Your Own Device",
          "Break Your Own Device"
        ],
        correct: [0],
        explanation: "BYOD bedeutet 'Bring Your Own Device' - Mitarbeiter bringen ihre eigenen Geräte zur Arbeit mit."
      },
      {
        id: 15,
        question: "Welche Risiken birgt BYOD?",
        type: "multiple",
        options: [
          "Verlust von Unternehmensdaten",
          "Malware-Infektionen",
          "Unbefugter Zugriff",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Risiken sind mit BYOD verbunden."
      },
      {
        id: 16,
        question: "Was ist ein 'Man-in-the-Middle' Angriff?",
        type: "single",
        options: [
          "Ein Angriff zwischen zwei Personen",
          "Ein Angriff, bei dem der Angreifer die Kommunikation abfängt",
          "Ein Angriff von innen",
          "Ein Angriff mit der Mitte"
        ],
        correct: [1],
        explanation: "Bei einem Man-in-the-Middle Angriff fängt der Angreifer die Kommunikation zwischen zwei Parteien ab."
      },
      {
        id: 17,
        question: "Welche Schutzmaßnahmen gibt es gegen Man-in-the-Middle Angriffe?",
        type: "multiple",
        options: [
          "HTTPS verwenden",
          "VPN nutzen",
          "Zertifikate prüfen",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Maßnahmen schützen vor Man-in-the-Middle Angriffen."
      },
      {
        id: 18,
        question: "Was ist 'Deepfake' im Kontext der IT-Sicherheit?",
        type: "single",
        options: [
          "Ein tiefes Loch im System",
          "Gefälschte Audio- oder Videoaufnahmen durch KI",
          "Ein tiefes Backup",
          "Ein tiefes Passwort"
        ],
        correct: [1],
        explanation: "Deepfakes sind gefälschte Audio- oder Videoaufnahmen, die durch künstliche Intelligenz erstellt werden."
      },
      {
        id: 19,
        question: "Welche Gefahren bergen Deepfakes?",
        type: "multiple",
        options: [
          "Verbreitung von Falschinformationen",
          "Identitätsdiebstahl",
          "Manipulation von Entscheidungen",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Gefahren sind mit Deepfakes verbunden."
      },
      {
        id: 20,
        question: "Was ist 'Quantum Computing' im Kontext der IT-Sicherheit?",
        type: "single",
        options: [
          "Ein Computer mit Quanten",
          "Ein Computer, der Quantenphysik nutzt",
          "Ein Computer für Quanten",
          "Ein Computer mit Quanten"
        ],
        correct: [1],
        explanation: "Quantum Computing nutzt Quantenphysik für Berechnungen und könnte aktuelle Verschlüsselungsmethoden brechen."
      },
      {
        id: 21,
        question: "Welche Verschlüsselungsmethoden sind 'quantum-resistant'?",
        type: "multiple",
        options: [
          "Lattice-basierte Kryptographie",
          "Hash-basierte Kryptographie",
          "Code-basierte Kryptographie",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Methoden gelten als quantum-resistant."
      },
      {
        id: 22,
        question: "Was ist 'Biometrische Authentifizierung'?",
        type: "single",
        options: [
          "Authentifizierung mit Biologie",
          "Authentifizierung mit körperlichen Merkmalen",
          "Authentifizierung mit Biometrie",
          "Authentifizierung mit Biologie"
        ],
        correct: [1],
        explanation: "Biometrische Authentifizierung nutzt körperliche Merkmale wie Fingerabdrücke oder Gesichtserkennung."
      },
      {
        id: 23,
        question: "Welche Risiken birgt biometrische Authentifizierung?",
        type: "multiple",
        options: [
          "Verlust der biometrischen Daten",
          "Fälschung der biometrischen Daten",
          "Unwiderruflichkeit bei Kompromittierung",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Risiken sind mit biometrischer Authentifizierung verbunden."
      },
      {
        id: 24,
        question: "Was ist 'Blockchain' im Kontext der IT-Sicherheit?",
        type: "single",
        options: [
          "Eine Kette aus Blöcken",
          "Eine dezentrale, fälschungssichere Datenbank",
          "Eine Block-Kette",
          "Eine Kette aus Blöcken"
        ],
        correct: [1],
        explanation: "Blockchain ist eine dezentrale, fälschungssichere Datenbank, die durch Kryptographie gesichert ist."
      },
      {
        id: 25,
        question: "Welche Anwendungen hat Blockchain in der IT-Sicherheit?",
        type: "multiple",
        options: [
          "Digitale Identitäten",
          "Sichere Transaktionen",
          "Audit-Trails",
          "Alle der genannten"
        ],
        correct: [3],
        explanation: "Alle genannten Anwendungen sind Beispiele für Blockchain in der IT-Sicherheit."
      }
    ]
  };

  // Fragen als einfachen JSON-String speichern (ohne Verschlüsselung für Tests)
  const questionsJson = JSON.stringify(demoQuestions);
  
  // Hash für Integrität erstellen
  const crypto = require('crypto');
  const hash = crypto.createHash('sha256').update(questionsJson).digest('hex');

  // Prüfen ob bereits ein Fragenkatalog existiert
  const existingCatalog = await prisma.fragenkatalog.findFirst();
  
  if (existingCatalog) {
    console.log('📝 Aktualisiere bestehenden Fragenkatalog...');
    await prisma.fragenkatalog.update({
      where: { id: existingCatalog.id },
      data: {
        fragen: questionsJson,
        hash: hash
      }
    });
    console.log(`✅ Fragenkatalog aktualisiert mit ID: ${existingCatalog.id}`);
  } else {
    console.log('📝 Erstelle neuen Fragenkatalog...');
    const fragenkatalog = await prisma.fragenkatalog.create({
      data: {
        fragen: questionsJson,
        hash: hash
      }
    });
    console.log(`✅ Neuer Fragenkatalog erstellt mit ID: ${fragenkatalog.id}`);
  }

  console.log(`📝 ${demoQuestions.questions.length} Fragen hinzugefügt`);
  console.log('🔓 Fragen sind unverschlüsselt für Test-Zwecke');
  console.log('🎲 Monatliche Zufallsauswahl von 15 Fragen wird aktiviert');
}

main()
  .catch((e) => {
    console.error('❌ Fehler beim Seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
