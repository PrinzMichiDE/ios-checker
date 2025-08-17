const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

// Deutsch/English: Erweiterter Fragenkatalog mit 90 Fragen für ISO 27001
// English: Extended question catalog with 90 questions for ISO 27001

const extendedQuestions = {
  questions: [
    // 1-10: Grundlagen der Informationssicherheit
    {
      id: 1,
      question: "Was ist der Zweck der ISO 27001?",
      type: "single",
      options: ["Qualitätsmanagement", "Informationssicherheit", "Umweltmanagement", "Arbeitsschutz"],
      correct: [1],
      explanation: "ISO 27001 ist der internationale Standard für Informationssicherheits-Managementsysteme (ISMS)."
    },
    {
      id: 2,
      question: "Welche der folgenden Maßnahmen gehören zur Informationssicherheit?",
      type: "multiple",
      options: ["Verschlüsselung sensibler Daten", "Regelmäßige Backups", "Zugriffskontrollen", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Maßnahmen sind wichtige Bestandteile der Informationssicherheit."
    },
    {
      id: 3,
      question: "Was bedeutet 'Need-to-Know' im Kontext der Informationssicherheit?",
      type: "single",
      options: ["Jeder Mitarbeiter hat Zugriff auf alle Informationen", "Nur berechtigte Personen erhalten Zugriff auf relevante Informationen", "Informationen werden öffentlich geteilt", "Zugriff wird nie verweigert"],
      correct: [1],
      explanation: "Das Need-to-Know-Prinzip bedeutet, dass nur berechtigte Personen Zugriff auf relevante Informationen erhalten."
    },
    {
      id: 4,
      question: "Welches ist das Hauptziel der Informationssicherheit?",
      type: "single",
      options: ["Maximierung der Produktivität", "Schutz der Vertraulichkeit, Integrität und Verfügbarkeit", "Minimierung der Kosten", "Erhöhung der Geschwindigkeit"],
      correct: [1],
      explanation: "Das Hauptziel ist der Schutz der drei Grundwerte: Vertraulichkeit, Integrität und Verfügbarkeit (CIA-Triade)."
    },
    {
      id: 5,
      question: "Was versteht man unter 'Vertraulichkeit' in der Informationssicherheit?",
      type: "single",
      options: ["Daten sind immer verfügbar", "Daten sind unverändert", "Daten sind nur für berechtigte Personen zugänglich", "Daten sind schnell abrufbar"],
      correct: [2],
      explanation: "Vertraulichkeit bedeutet, dass Informationen nur für berechtigte Personen zugänglich sind."
    },
    {
      id: 6,
      question: "Welche Komponenten umfasst ein ISMS?",
      type: "multiple",
      options: ["Richtlinien und Verfahren", "Risikobewertung", "Schulungen", "Alle der genannten"],
      correct: [3],
      explanation: "Ein ISMS umfasst alle genannten Komponenten und mehr."
    },
    {
      id: 7,
      question: "Was ist ein Sicherheitsvorfall?",
      type: "single",
      options: ["Ein geplanter Sicherheitstest", "Ein unerwünschtes Ereignis, das die Informationssicherheit beeinträchtigt", "Eine regelmäßige Überprüfung", "Ein erfolgreicher Angriff"],
      correct: [1],
      explanation: "Ein Sicherheitsvorfall ist ein unerwünschtes Ereignis, das die Informationssicherheit beeinträchtigt."
    },
    {
      id: 8,
      question: "Welche Rolle spielt die Geschäftsleitung in der Informationssicherheit?",
      type: "single",
      options: ["Keine besondere Rolle", "Nur finanzielle Unterstützung", "Führung und Verpflichtung zur Informationssicherheit", "Nur technische Implementierung"],
      correct: [2],
      explanation: "Die Geschäftsleitung hat die Führungsverantwortung und muss sich zur Informationssicherheit verpflichten."
    },
    {
      id: 9,
      question: "Was ist der Zweck einer Sicherheitsrichtlinie?",
      type: "single",
      options: ["Nur Dokumentation", "Festlegung von Regeln und Verantwortlichkeiten", "Nur für IT-Mitarbeiter", "Nur für externe Auditoren"],
      correct: [1],
      explanation: "Sicherheitsrichtlinien legen Regeln, Verantwortlichkeiten und Erwartungen fest."
    },
    {
      id: 10,
      question: "Welche Art von Risiko stellt ein unverschlüsseltes WLAN dar?",
      type: "single",
      options: ["Kein Risiko", "Niedriges Risiko", "Mittleres bis hohes Risiko", "Nur für externe Benutzer relevant"],
      correct: [2],
      explanation: "Unverschlüsselte WLANs stellen ein mittleres bis hohes Risiko dar, da Daten abgefangen werden können."

    },

    // 11-20: Risikomanagement
    {
      id: 11,
      question: "Was ist der erste Schritt im Risikomanagement-Prozess?",
      type: "single",
      options: ["Risikobehandlung", "Risikobewertung", "Risikoidentifikation", "Risikoüberwachung"],
      correct: [2],
      explanation: "Die Risikoidentifikation ist der erste Schritt, gefolgt von der Bewertung, Behandlung und Überwachung."
    },
    {
      id: 12,
      question: "Welche Faktoren werden bei der Risikobewertung berücksichtigt?",
      type: "multiple",
      options: ["Wahrscheinlichkeit des Eintritts", "Auswirkung auf das Unternehmen", "Kosten der Behandlung", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Faktoren sind wichtig für eine umfassende Risikobewertung."
    },
    {
      id: 13,
      question: "Was bedeutet 'Risikoakzeptanz'?",
      type: "single",
      options: ["Alle Risiken werden eliminiert", "Das Unternehmen akzeptiert bewusst ein bestimmtes Risiko", "Risiken werden ignoriert", "Nur niedrige Risiken werden akzeptiert"],
      correct: [1],
      explanation: "Risikoakzeptanz bedeutet, dass das Unternehmen bewusst ein bestimmtes Risiko akzeptiert."
    },
    {
      id: 14,
      question: "Welche Risikobehandlungsstrategie ist am effektivsten?",
      type: "single",
      options: ["Risiko vermeiden", "Risiko übertragen", "Risiko reduzieren", "Es hängt vom spezifischen Risiko ab"],
      correct: [3],
      explanation: "Die effektivste Strategie hängt vom spezifischen Risiko und Kontext ab."
    },
    {
      id: 15,
      question: "Was ist ein 'Restrisiko'?",
      type: "single",
      options: ["Ein neues Risiko", "Das verbleibende Risiko nach der Behandlung", "Ein ignoriertes Risiko", "Ein externes Risiko"],
      correct: [1],
      explanation: "Das Restrisiko ist das verbleibende Risiko nach der Anwendung von Behandlungsmaßnahmen."
    },
    {
      id: 16,
      question: "Wie oft sollte eine Risikobewertung durchgeführt werden?",
      type: "single",
      options: ["Nur einmal", "Jährlich oder bei wesentlichen Änderungen", "Nur bei Vorfällen", "Nur für neue Systeme"],
      correct: [1],
      explanation: "Risikobewertungen sollten regelmäßig (mindestens jährlich) und bei wesentlichen Änderungen durchgeführt werden."
    },
    {
      id: 17,
      question: "Welche Dokumente sind für das Risikomanagement erforderlich?",
      type: "multiple",
      options: ["Risikoregister", "Behandlungspläne", "Überwachungsberichte", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Dokumente sind für ein effektives Risikomanagement erforderlich."
    },
    {
      id: 18,
      question: "Was ist der Zweck einer Risikomatrix?",
      type: "single",
      options: ["Nur visuelle Darstellung", "Priorisierung von Risiken nach Wahrscheinlichkeit und Auswirkung", "Nur für externe Berichte", "Nur für IT-Risiken"],
      correct: [1],
      explanation: "Eine Risikomatrix hilft bei der Priorisierung von Risiken nach Wahrscheinlichkeit und Auswirkung."
    },
    {
      id: 19,
      question: "Welche Rolle spielen Stakeholder im Risikomanagement?",
      type: "single",
      options: ["Keine Rolle", "Nur finanzielle Unterstützung", "Aktive Beteiligung und Kommunikation", "Nur bei hohen Risiken"],
      correct: [2],
      explanation: "Stakeholder sollten aktiv am Risikomanagement beteiligt sein und regelmäßig kommuniziert werden."
    },
    {
      id: 20,
      question: "Was ist ein 'Kritischer Erfolgsfaktor' im Risikomanagement?",
      type: "single",
      options: ["Nur finanzielle Ressourcen", "Unterstützung der Geschäftsleitung", "Nur technische Lösungen", "Nur externe Berater"],
      correct: [1],
      explanation: "Die Unterstützung der Geschäftsleitung ist ein kritischer Erfolgsfaktor für das Risikomanagement."

    },

    // 21-30: Zugriffskontrolle
    {
      id: 21,
      question: "Was ist der Zweck der Zugriffskontrolle?",
      type: "single",
      options: ["Nur Benutzerfreundlichkeit", "Sicherstellung, dass nur berechtigte Personen Zugriff haben", "Nur für IT-Systeme", "Nur für externe Benutzer"],
      correct: [1],
      explanation: "Zugriffskontrolle stellt sicher, dass nur berechtigte Personen Zugriff auf Ressourcen haben."
    },
    {
      id: 22,
      question: "Welche Arten der Zugriffskontrolle gibt es?",
      type: "multiple",
      options: ["Physische Zugriffskontrolle", "Logische Zugriffskontrolle", "Biometrische Zugriffskontrolle", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Arten der Zugriffskontrolle sind wichtig für umfassende Sicherheit."
    },
    {
      id: 23,
      question: "Was ist 'Multi-Faktor-Authentifizierung'?",
      type: "single",
      options: ["Nur Passwort", "Kombination aus mindestens zwei verschiedenen Authentifizierungsmethoden", "Nur biometrische Daten", "Nur Smartcard"],
      correct: [1],
      explanation: "MFA kombiniert mindestens zwei verschiedene Authentifizierungsmethoden."
    },
    {
      id: 24,
      question: "Welches ist das stärkste Passwort?",
      type: "single",
      options: ["123456", "password", "P@ssw0rd!", "abc123"],
      correct: [2],
      explanation: "P@ssw0rd! ist das stärkste, da es Groß-/Kleinbuchstaben, Zahlen und Sonderzeichen enthält."
    },
    {
      id: 25,
      question: "Was bedeutet 'Least Privilege'?",
      type: "single",
      options: ["Alle Benutzer haben alle Rechte", "Benutzer erhalten nur die minimal notwendigen Rechte", "Nur Administratoren haben Rechte", "Rechte werden nie vergeben"],
      correct: [1],
      explanation: "Das Least-Privilege-Prinzip bedeutet, dass Benutzer nur die minimal notwendigen Rechte erhalten."
    },
    {
      id: 26,
      question: "Wie oft sollten Passwörter geändert werden?",
      type: "single",
      options: ["Nie", "Nur bei Vorfällen", "Regelmäßig (z.B. alle 90 Tage)", "Nur für Administratoren"],
      correct: [2],
      explanation: "Passwörter sollten regelmäßig geändert werden, typischerweise alle 90 Tage."
    },
    {
      id: 27,
      question: "Was ist der Zweck von 'Session-Management'?",
      type: "single",
      options: ["Nur Benutzerfreundlichkeit", "Kontrolle der aktiven Sitzungen und automatische Abmeldung", "Nur für Webanwendungen", "Nur für mobile Geräte"],
      correct: [1],
      explanation: "Session-Management kontrolliert aktive Sitzungen und sorgt für automatische Abmeldung."
    },
    {
      id: 28,
      question: "Welche Maßnahme verhindert 'Session Hijacking'?",
      type: "multiple",
      options: ["HTTPS verwenden", "Session-Tokens rotieren", "Regelmäßige Abmeldung", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Maßnahmen helfen bei der Verhinderung von Session Hijacking."
    },
    {
      id: 29,
      question: "Was ist 'Privileged Access Management'?",
      type: "single",
      options: ["Nur für IT-Administratoren", "Verwaltung und Überwachung privilegierter Zugriffe", "Nur für externe Berater", "Nur für Geschäftsleitung"],
      correct: [1],
      explanation: "PAM verwaltet und überwacht alle privilegierten Zugriffe im Unternehmen."
    },
    {
      id: 30,
      question: "Welche Rolle spielen 'Access Reviews'?",
      type: "single",
      options: ["Keine Rolle", "Regelmäßige Überprüfung der Zugriffsberechtigungen", "Nur bei Vorfällen", "Nur für neue Mitarbeiter"],
      correct: [1],
      explanation: "Access Reviews sind regelmäßige Überprüfungen der Zugriffsberechtigungen."

    },

    // 31-40: Verschlüsselung und Kryptographie
    {
      id: 31,
      question: "Was ist der Zweck der Verschlüsselung?",
      type: "single",
      options: ["Nur Datenkompression", "Schutz der Vertraulichkeit von Daten", "Nur für Übertragung", "Nur für Speicherung"],
      correct: [1],
      explanation: "Verschlüsselung schützt die Vertraulichkeit von Daten."
    },
    {
      id: 32,
      question: "Welche Verschlüsselungsarten gibt es?",
      type: "multiple",
      options: ["Symmetrische Verschlüsselung", "Asymmetrische Verschlüsselung", "Hash-Funktionen", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Verschlüsselungsarten sind wichtige Bestandteile der Kryptographie."
    },
    {
      id: 33,
      question: "Was ist der Unterschied zwischen symmetrischer und asymmetrischer Verschlüsselung?",
      type: "single",
      options: ["Kein Unterschied", "Symmetrisch: ein Schlüssel, asymmetrisch: zwei Schlüssel", "Nur die Geschwindigkeit", "Nur die Sicherheit"],
      correct: [1],
      explanation: "Symmetrische Verschlüsselung verwendet einen Schlüssel, asymmetrische zwei Schlüssel (öffentlich/privat)."
    },
    {
      id: 34,
      question: "Was ist ein 'Hash'?",
      type: "single",
      options: ["Eine Art Verschlüsselung", "Ein einseitiger Algorithmus zur Datenverarbeitung", "Nur für Passwörter", "Nur für digitale Signaturen"],
      correct: [1],
      explanation: "Ein Hash ist ein einseitiger Algorithmus zur Datenverarbeitung."
    },
    {
      id: 35,
      question: "Welches ist der sicherste Hash-Algorithmus?",
      type: "single",
      options: ["MD5", "SHA-1", "SHA-256", "Alle gleich sicher"],
      correct: [2],
      explanation: "SHA-256 ist der sicherste der genannten Hash-Algorithmen."
    },
    {
      id: 36,
      question: "Was ist der Zweck einer 'Digitalen Signatur'?",
      type: "single",
      options: ["Nur Authentifizierung", "Authentifizierung und Integrität", "Nur Verschlüsselung", "Nur Kompression"],
      correct: [1],
      explanation: "Digitale Signaturen dienen der Authentifizierung und Integrität."
    },
    {
      id: 37,
      question: "Welche Verschlüsselungsstandards sind für Unternehmen empfohlen?",
      type: "multiple",
      options: ["AES-256", "RSA-2048", "TLS 1.3", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Standards sind für Unternehmen empfohlen."
    },
    {
      id: 38,
      question: "Was ist 'End-to-End-Verschlüsselung'?",
      type: "single",
      options: ["Nur Client-seitige Verschlüsselung", "Verschlüsselung von der Quelle bis zum Ziel", "Nur Server-seitige Verschlüsselung", "Nur für E-Mails"],
      correct: [1],
      explanation: "End-to-End-Verschlüsselung bedeutet Verschlüsselung von der Quelle bis zum Ziel."
    },
    {
      id: 39,
      question: "Welche Rolle spielt der 'Schlüsselaustausch'?",
      type: "single",
      options: ["Keine Rolle", "Sichere Übertragung von Verschlüsselungsschlüsseln", "Nur für symmetrische Verschlüsselung", "Nur für Hash-Funktionen"],
      correct: [1],
      explanation: "Der Schlüsselaustausch ist wichtig für die sichere Übertragung von Verschlüsselungsschlüsseln."
    },
    {
      id: 40,
      question: "Was ist 'Homomorphe Verschlüsselung'?",
      type: "single",
      options: ["Nur für Textdaten", "Verschlüsselung, die Berechnungen auf verschlüsselten Daten ermöglicht", "Nur für symmetrische Verschlüsselung", "Nur für Hash-Funktionen"],
      correct: [1],
      explanation: "Homomorphe Verschlüsselung ermöglicht Berechnungen auf verschlüsselten Daten."

    },

    // 41-50: Netzwerksicherheit
    {
      id: 41,
      question: "Was ist der Zweck einer Firewall?",
      type: "single",
      options: ["Nur Geschwindigkeitsoptimierung", "Kontrolle des Netzwerkverkehrs und Schutz vor Angriffen", "Nur für externe Verbindungen", "Nur für interne Verbindungen"],
      correct: [1],
      explanation: "Eine Firewall kontrolliert den Netzwerkverkehr und schützt vor Angriffen."
    },
    {
      id: 42,
      question: "Welche Arten von Firewalls gibt es?",
      type: "multiple",
      options: ["Packet-Filter", "Stateful Inspection", "Application-Level", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Firewall-Typen sind wichtig für umfassende Netzwerksicherheit."
    },
    {
      id: 43,
      question: "Was ist ein 'Intrusion Detection System' (IDS)?",
      type: "single",
      options: ["Nur eine Firewall", "System zur Erkennung von Angriffen", "Nur für externe Angriffe", "Nur für interne Bedrohungen"],
      correct: [1],
      explanation: "Ein IDS erkennt Angriffe und verdächtige Aktivitäten im Netzwerk."
    },
    {
      id: 44,
      question: "Was ist der Unterschied zwischen IDS und IPS?",
      type: "single",
      options: ["Kein Unterschied", "IDS erkennt, IPS verhindert", "Nur die Kosten", "Nur die Geschwindigkeit"],
      correct: [1],
      explanation: "Ein IDS erkennt Angriffe, ein IPS verhindert sie aktiv."
    },
    {
      id: 45,
      question: "Welche Maßnahmen schützen vor 'Man-in-the-Middle'-Angriffen?",
      type: "multiple",
      options: ["HTTPS verwenden", "Zertifikatsvalidierung", "VPN-Verbindungen", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Maßnahmen schützen vor Man-in-the-Middle-Angriffen."
    },
    {
      id: 46,
      question: "Was ist ein 'Virtual Private Network' (VPN)?",
      type: "single",
      options: ["Nur für externe Mitarbeiter", "Sichere Verbindung über öffentliche Netzwerke", "Nur für interne Kommunikation", "Nur für E-Mails"],
      correct: [1],
      explanation: "Ein VPN ermöglicht sichere Verbindungen über öffentliche Netzwerke."
    },
    {
      id: 47,
      question: "Welche Protokolle sind für VPNs sicher?",
      type: "multiple",
      options: ["IPsec", "OpenVPN", "WireGuard", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Protokolle sind für VPNs sicher."
    },
    {
      id: 48,
      question: "Was ist 'Network Segmentation'?",
      type: "single",
      options: ["Nur Netzwerkoptimierung", "Aufteilung des Netzwerks in separate Bereiche", "Nur für externe Verbindungen", "Nur für interne Verbindungen"],
      correct: [1],
      explanation: "Network Segmentation teilt das Netzwerk in separate, sichere Bereiche auf."
    },
    {
      id: 49,
      question: "Welche Rolle spielen 'Network Access Control' (NAC)?",
      type: "single",
      options: ["Keine Rolle", "Kontrolle des Zugriffs auf das Netzwerk", "Nur für externe Benutzer", "Nur für mobile Geräte"],
      correct: [1],
      explanation: "NAC kontrolliert den Zugriff auf das Netzwerk basierend auf Sicherheitsrichtlinien."
    },
    {
      id: 50,
      question: "Was ist ein 'Honeypot'?",
      type: "single",
      options: ["Nur ein süßer Name", "Ein System zur Erkennung von Angriffen", "Nur für externe Angriffe", "Nur für interne Bedrohungen"],
      correct: [1],
      explanation: "Ein Honeypot ist ein System, das Angriffe anzieht und analysiert."

    },

    // 51-60: Anwendungssicherheit
    {
      id: 51,
      question: "Was ist 'Input Validation'?",
      type: "single",
      options: ["Nur Benutzerfreundlichkeit", "Überprüfung und Bereinigung von Eingabedaten", "Nur für Webanwendungen", "Nur für mobile Apps"],
      correct: [1],
      explanation: "Input Validation überprüft und bereinigt alle Eingabedaten."
    },
    {
      id: 52,
      question: "Welche Angriffe verhindert Input Validation?",
      type: "multiple",
      options: ["SQL Injection", "Cross-Site Scripting", "Command Injection", "Alle der genannten"],
      correct: [3],
      explanation: "Input Validation verhindert alle genannten Angriffe."
    },
    {
      id: 53,
      question: "Was ist 'Output Encoding'?",
      type: "single",
      options: ["Nur Datenkompression", "Sichere Darstellung von Daten in der Ausgabe", "Nur für Webanwendungen", "Nur für mobile Apps"],
      correct: [1],
      explanation: "Output Encoding stellt Daten sicher in der Ausgabe dar."
    },
    {
      id: 54,
      question: "Welche Rolle spielt 'Secure Coding'?",
      type: "single",
      options: ["Keine Rolle", "Entwicklung sicherer Anwendungen von Anfang an", "Nur für kritische Anwendungen", "Nur für externe Entwickler"],
      correct: [1],
      explanation: "Secure Coding entwickelt Anwendungen von Anfang an sicher."
    },
    {
      id: 55,
      question: "Was ist 'Code Review'?",
      type: "single",
      options: ["Nur für externe Entwickler", "Überprüfung von Code auf Sicherheitsprobleme", "Nur für kritische Anwendungen", "Nur für Webanwendungen"],
      correct: [1],
      explanation: "Code Review überprüft Code auf Sicherheitsprobleme und Qualität."
    },
    {
      id: 56,
      question: "Welche Tools unterstützen sichere Entwicklung?",
      type: "multiple",
      options: ["Static Code Analysis", "Dynamic Application Security Testing", "Interactive Application Security Testing", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Tools unterstützen sichere Entwicklung."
    },
    {
      id: 57,
      question: "Was ist 'Dependency Management'?",
      type: "single",
      options: ["Nur für externe Bibliotheken", "Verwaltung und Überwachung von Abhängigkeiten", "Nur für kritische Anwendungen", "Nur für Webanwendungen"],
      correct: [1],
      explanation: "Dependency Management verwaltet und überwacht alle Abhängigkeiten."
    },
    {
      id: 58,
      question: "Welche Rolle spielt 'Threat Modeling'?",
      type: "single",
      options: ["Keine Rolle", "Identifikation und Bewertung von Bedrohungen", "Nur für externe Bedrohungen", "Nur für kritische Anwendungen"],
      correct: [1],
      explanation: "Threat Modeling identifiziert und bewertet Bedrohungen für Anwendungen."
    },
    {
      id: 59,
      question: "Was ist 'Secure Software Development Lifecycle' (SSDLC)?",
      type: "single",
      options: ["Nur für kritische Anwendungen", "Integration von Sicherheit in den gesamten Entwicklungsprozess", "Nur für externe Entwickler", "Nur für Webanwendungen"],
      correct: [1],
      explanation: "SSDLC integriert Sicherheit in den gesamten Entwicklungsprozess."
    },
    {
      id: 60,
      question: "Welche Sicherheitsrichtlinien sind für Entwickler wichtig?",
      type: "multiple",
      options: ["Coding Standards", "Security Guidelines", "Review Procedures", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Richtlinien sind für Entwickler wichtig."

    },

    // 61-70: Physische Sicherheit
    {
      id: 61,
      question: "Was ist der Zweck der physischen Sicherheit?",
      type: "single",
      options: ["Nur für Gebäude", "Schutz von Personen, Ausrüstung und Informationen", "Nur für externe Bedrohungen", "Nur für interne Bedrohungen"],
      correct: [1],
      explanation: "Physische Sicherheit schützt Personen, Ausrüstung und Informationen."
    },
    {
      id: 62,
      question: "Welche Maßnahmen gehören zur physischen Sicherheit?",
      type: "multiple",
      options: ["Zugangskontrolle", "Videoüberwachung", "Alarmsysteme", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Maßnahmen gehören zur physischen Sicherheit."
    },
    {
      id: 63,
      question: "Was ist der Zweck von 'Zutrittskontrolle'?",
      type: "single",
      options: ["Nur für externe Besucher", "Kontrolle des Zugangs zu Gebäuden und Bereichen", "Nur für Mitarbeiter", "Nur für Lieferanten"],
      correct: [1],
      explanation: "Zutrittskontrolle kontrolliert den Zugang zu Gebäuden und Bereichen."
    },
    {
      id: 64,
      question: "Welche Arten der Zutrittskontrolle gibt es?",
      type: "multiple",
      options: ["Schlüssel", "Magnetkarten", "Biometrie", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Arten der Zutrittskontrolle sind üblich."
    },
    {
      id: 65,
      question: "Was ist der Zweck von 'Videoüberwachung'?",
      type: "single",
      options: ["Nur für externe Bereiche", "Überwachung und Aufzeichnung von Aktivitäten", "Nur für interne Bereiche", "Nur für Parkplätze"],
      correct: [1],
      explanation: "Videoüberwachung überwacht und zeichnet Aktivitäten auf."
    },
    {
      id: 66,
      question: "Welche Bereiche sollten besonders geschützt werden?",
      type: "multiple",
      options: ["Serverräume", "Datenzentren", "Sensible Bereiche", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Bereiche sollten besonders geschützt werden."
    },
    {
      id: 67,
      question: "Was ist der Zweck von 'Alarmsystemen'?",
      type: "single",
      options: ["Nur für Einbrüche", "Früherkennung und Alarmierung bei Vorfällen", "Nur für Feuer", "Nur für Überschwemmungen"],
      correct: [1],
      explanation: "Alarmsysteme erkennen Vorfälle früh und alarmieren entsprechend."
    },
    {
      id: 68,
      question: "Welche Rolle spielt 'Umgebungsschutz'?",
      type: "single",
      options: ["Keine Rolle", "Schutz vor Umgebungsgefahren", "Nur für externe Bedrohungen", "Nur für interne Bedrohungen"],
      correct: [1],
      explanation: "Umgebungsschutz schützt vor Umgebungsgefahren wie Feuer, Wasser, etc."
    },
    {
      id: 69,
      question: "Was ist der Zweck von 'Notfallplänen'?",
      type: "single",
      options: ["Nur für externe Notfälle", "Strukturierte Reaktion auf Notfälle", "Nur für interne Notfälle", "Nur für IT-Notfälle"],
      correct: [1],
      explanation: "Notfallpläne ermöglichen eine strukturierte Reaktion auf Notfälle."
    },
    {
      id: 70,
      question: "Welche Übungen sind für die physische Sicherheit wichtig?",
      type: "multiple",
      options: ["Evakuierungsübungen", "Sicherheitsübungen", "Notfallübungen", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Übungen sind für die physische Sicherheit wichtig."

    },

    // 71-80: Incident Management
    {
      id: 71,
      question: "Was ist der Zweck des Incident Management?",
      type: "single",
      options: ["Nur für IT-Vorfälle", "Strukturierte Behandlung von Sicherheitsvorfällen", "Nur für externe Vorfälle", "Nur für interne Vorfälle"],
      correct: [1],
      explanation: "Incident Management behandelt Sicherheitsvorfälle strukturiert."
    },
    {
      id: 72,
      question: "Welche Phasen hat der Incident Management-Prozess?",
      type: "multiple",
      options: ["Identifikation", "Bewertung", "Behandlung", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Phasen sind Teil des Incident Management-Prozesses."
    },
    {
      id: 73,
      question: "Was ist ein 'Incident Response Team'?",
      type: "single",
      options: ["Nur für IT-Mitarbeiter", "Team zur Behandlung von Sicherheitsvorfällen", "Nur für externe Vorfälle", "Nur für kritische Vorfälle"],
      correct: [1],
      explanation: "Ein Incident Response Team behandelt Sicherheitsvorfälle."
    },
    {
      id: 74,
      question: "Welche Rollen hat ein Incident Response Team?",
      type: "multiple",
      options: ["Team Leader", "Technical Lead", "Communications Lead", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Rollen sind in einem Incident Response Team wichtig."
    },
    {
      id: 75,
      question: "Was ist der Zweck der 'Incident-Klassifizierung'?",
      type: "single",
      options: ["Nur für externe Berichte", "Priorisierung und angemessene Behandlung", "Nur für interne Berichte", "Nur für IT-Vorfälle"],
      correct: [1],
      explanation: "Incident-Klassifizierung ermöglicht Priorisierung und angemessene Behandlung."
    },
    {
      id: 76,
      question: "Welche Eskalationsstufen gibt es?",
      type: "multiple",
      options: ["Level 1", "Level 2", "Level 3", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Eskalationsstufen sind üblich."
    },
    {
      id: 77,
      question: "Was ist der Zweck der 'Post-Incident-Analyse'?",
      type: "single",
      options: ["Nur für externe Berichte", "Lernen und Verbesserung", "Nur für interne Berichte", "Nur für IT-Vorfälle"],
      correct: [1],
      explanation: "Post-Incident-Analyse ermöglicht Lernen und Verbesserung."
    },
    {
      id: 78,
      question: "Welche Dokumentation ist für Incident Management erforderlich?",
      type: "multiple",
      options: ["Incident Reports", "Response Procedures", "Lessons Learned", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Dokumentationen sind für Incident Management erforderlich."
    },
    {
      id: 79,
      question: "Was ist der Zweck von 'Incident-Übungen'?",
      type: "single",
      options: ["Nur für externe Vorfälle", "Vorbereitung auf echte Vorfälle", "Nur für interne Vorfälle", "Nur für IT-Vorfälle"],
      correct: [1],
      explanation: "Incident-Übungen bereiten auf echte Vorfälle vor."
    },
    {
      id: 80,
      question: "Welche Kommunikation ist bei Vorfällen wichtig?",
      type: "multiple",
      options: ["Interne Kommunikation", "Externe Kommunikation", "Stakeholder-Kommunikation", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Kommunikationsarten sind bei Vorfällen wichtig."

    },

    // 81-90: Business Continuity und Disaster Recovery
    {
      id: 81,
      question: "Was ist der Zweck von Business Continuity Management?",
      type: "single",
      options: ["Nur für IT-Systeme", "Aufrechterhaltung kritischer Geschäftsprozesse", "Nur für externe Störungen", "Nur für interne Störungen"],
      correct: [1],
      explanation: "BCM sorgt für die Aufrechterhaltung kritischer Geschäftsprozesse."
    },
    {
      id: 82,
      question: "Welche Komponenten hat ein BCM-Plan?",
      type: "multiple",
      options: ["Business Impact Analysis", "Recovery Strategies", "Testing Procedures", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Komponenten sind Teil eines BCM-Plans."
    },
    {
      id: 83,
      question: "Was ist 'Business Impact Analysis'?",
      type: "single",
      options: ["Nur für IT-Systeme", "Analyse der Auswirkungen von Störungen", "Nur für externe Störungen", "Nur für interne Störungen"],
      correct: [1],
      explanation: "BIA analysiert die Auswirkungen von Störungen auf Geschäftsprozesse."
    },
    {
      id: 84,
      question: "Welche Recovery-Strategien gibt es?",
      type: "multiple",
      options: ["Hot Site", "Warm Site", "Cold Site", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Recovery-Strategien sind üblich."
    },
    {
      id: 85,
      question: "Was ist der Zweck von 'Recovery Time Objectives'?",
      type: "single",
      options: ["Nur für IT-Systeme", "Festlegung der maximalen Ausfallzeit", "Nur für externe Störungen", "Nur für interne Störungen"],
      correct: [1],
      explanation: "RTOs legen die maximale Ausfallzeit fest."
    },
    {
      id: 86,
      question: "Welche Tests sind für BCM wichtig?",
      type: "multiple",
      options: ["Tabletop Exercises", "Functional Tests", "Full-Scale Tests", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Tests sind für BCM wichtig."
    },
    {
      id: 87,
      question: "Was ist der Zweck von 'Disaster Recovery'?",
      type: "single",
      options: ["Nur für IT-Systeme", "Wiederherstellung nach Katastrophen", "Nur für externe Katastrophen", "Nur für interne Katastrophen"],
      correct: [1],
      explanation: "Disaster Recovery sorgt für die Wiederherstellung nach Katastrophen."
    },
    {
      id: 88,
      question: "Welche Backup-Strategien gibt es?",
      type: "multiple",
      options: ["Full Backup", "Incremental Backup", "Differential Backup", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Backup-Strategien sind üblich."
    },
    {
      id: 89,
      question: "Was ist der Zweck von 'Recovery Point Objectives'?",
      type: "single",
      options: ["Nur für IT-Systeme", "Festlegung des maximalen Datenverlusts", "Nur für externe Störungen", "Nur für interne Störungen"],
      correct: [1],
      explanation: "RPOs legen den maximalen Datenverlust fest."
    },
    {
      id: 90,
      question: "Welche Dokumentation ist für BCM erforderlich?",
      type: "multiple",
      options: ["BCM-Plan", "Recovery-Procedures", "Testing-Dokumentation", "Alle der genannten"],
      correct: [3],
      explanation: "Alle genannten Dokumentationen sind für BCM erforderlich."
    }
  ]
};

async function main() {
  try {
    console.log("🌱 Erstelle erweiterten Fragenkatalog mit 90 Fragen...");
    
    // Prüfe ob bereits ein Katalog existiert
    const existingCatalog = await prisma.fragenkatalog.findFirst({
      orderBy: { erstellungsdatum: "desc" }
    });

    if (existingCatalog) {
      // Aktualisiere den bestehenden Katalog
      const updatedCatalog = await prisma.fragenkatalog.update({
        where: { id: existingCatalog.id },
        data: {
          fragen: JSON.stringify(extendedQuestions),
          erstellungsdatum: new Date(),
          hash: Buffer.from(JSON.stringify(extendedQuestions)).toString('hex').substring(0, 64)
        }
      });
      console.log(`✅ Bestehender Fragenkatalog aktualisiert mit ID: ${updatedCatalog.id}`);
    } else {
      // Erstelle einen neuen Katalog
      const newCatalog = await prisma.fragenkatalog.create({
        data: {
          fragen: JSON.stringify(extendedQuestions),
          erstellungsdatum: new Date(),
          hash: Buffer.from(JSON.stringify(extendedQuestions)).toString('hex').substring(0, 64)
        }
      });
      console.log(`✅ Neuer Fragenkatalog erstellt mit ID: ${newCatalog.id}`);
    }

    console.log(`📝 ${extendedQuestions.questions.length} Fragen hinzugefügt`);
    console.log("🎯 Fragenkategorien:");
    console.log("   - Grundlagen der Informationssicherheit (1-10)");
    console.log("   - Risikomanagement (11-20)");
    console.log("   - Zugriffskontrolle (21-30)");
    console.log("   - Verschlüsselung und Kryptographie (31-40)");
    console.log("   - Netzwerksicherheit (41-50)");
    console.log("   - Anwendungssicherheit (51-60)");
    console.log("   - Physische Sicherheit (61-70)");
    console.log("   - Incident Management (71-80)");
    console.log("   - Business Continuity und Disaster Recovery (81-90)");

  } catch (error) {
    console.error("❌ Fehler beim Erstellen des erweiterten Fragenkatalogs:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .then(() => {
    console.log("✅ Erweiterter Fragenkatalog erfolgreich erstellt!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Fehler:", error);
    process.exit(1);
  });

