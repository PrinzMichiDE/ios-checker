# Wissens-Check App

Eine ISO 27001-konforme Wissens-Check-Anwendung für Mitarbeiter, entwickelt mit Next.js und modernen Web-Technologien.

## 🚀 Features

- **Authentifizierung**: OAuth (Azure Entra ID) + Basic Auth (optional)
- **Quiz-System**: Interaktive Wissens-Checks mit verschlüsselten Fragen
- **Dashboard**: Rollen-basierte Auswertungen für Führungskräfte
- **Sicherheit**: ISO 27001-konform mit Verschlüsselung und Audit-Logging
- **i18n**: Deutsche und englische Lokalisierung
- **Responsive Design**: Moderne UI mit Tailwind CSS

## 🛠️ Technologie-Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS v4
- **Backend**: Next.js API Routes, Prisma ORM
- **Datenbank**: SQLite mit Verschlüsselung
- **Auth**: NextAuth.js v4 mit Azure AD + Basic Auth
- **State Management**: React Query (TanStack Query)
- **Formulare**: React Hook Form + Zod Validierung
- **Charts**: Recharts für Datenvisualisierung
- **Logging**: Winston für strukturierte Logs

## 📋 Voraussetzungen

- Node.js 18+ 
- npm oder yarn
- Azure Entra ID (optional, für OAuth)

## 🔧 Installation

1. **Repository klonen**
   ```bash
   git clone <repository-url>
   cd iso-check/web
   ```

2. **Dependencies installieren**
   ```bash
   npm install
   ```

3. **Umgebungsvariablen konfigurieren**
   ```bash
   cp .env.example .env
   # .env-Datei mit den notwendigen Werten bearbeiten
   ```

4. **Datenbank einrichten**
   ```bash
   npm run prisma:generate
   npm run prisma:push
   npm run prisma:seed
   npm run prisma:seed-catalog
   ```

5. **Development-Server starten**
   ```bash
   npm run dev
   ```

## ⚙️ Konfiguration

### Erforderliche Umgebungsvariablen

```env
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=dein-super-geheimer-secret-key

# Datenbank
DATABASE_URL=file:./dev.db

# Verschlüsselung
ENCRYPTION_KEY=dein-32-zeichen-encryption-key

# Webhook-Sicherheit
WEBHOOK_HMAC_SECRET=dein-webhook-hmac-secret
```

### Optionale Umgebungsvariablen

```env
# Azure AD (OAuth)
AZURE_AD_CLIENT_ID=
AZURE_AD_CLIENT_SECRET=
AZURE_AD_TENANT_ID=

# Basic Auth
AUTH_BASIC_ENABLED=true
BASIC_AUTH_USERNAME=testuser
BASIC_AUTH_PASSWORD=ChangeMe!123456

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=100
```

## 🗄️ Datenbank-Schema

### User
- `id`: Eindeutige ID
- `username`: Benutzername (eindeutig)
- `password`: Gehashtes Passwort (bcrypt)
- `role`: Rolle (mitarbeiter/fuehrungskraft)

### Fragenkatalog
- `id`: Eindeutige ID
- `fragen`: Verschlüsselte JSON-Fragen
- `erstellungsdatum`: Erstellungsdatum
- `hash`: Integritäts-Hash

### MitarbeiterErgebnis
- `id`: Eindeutige ID
- `userId`: Benutzer-ID
- `fragenkatalogId`: Fragenkatalog-Referenz
- `antworten`: Verschlüsselte Antworten
- `punkte`: Erreichte Punkte
- `datum`: Abschlussdatum
- `auditLog`: Verschlüsseltes Audit-Log

## 🔐 Sicherheitsfeatures

- **Verschlüsselung**: AES-GCM für sensible Daten
- **Authentifizierung**: OAuth + Basic Auth mit MFA
- **Autorisierung**: Rollen-basierte Zugriffskontrolle (RBAC)
- **Audit-Logging**: Vollständige Aktivitätsprotokollierung
- **HMAC-Validierung**: Sichere Webhook-Verarbeitung
- **Rate Limiting**: Schutz vor Brute-Force-Angriffen

## 📱 Verwendung

### Mitarbeiter
1. Anmelden (OAuth oder Basic Auth)
2. Quiz starten
3. Fragen beantworten
4. Ergebnis einsehen

### Führungskräfte
1. Anmelden mit Führungskraft-Rolle
2. Dashboard aufrufen
3. Statistiken und Auswertungen einsehen
4. Daten exportieren

## 🧪 Tests

```bash
# Unit-Tests
npm run test

# E2E-Tests
npm run test:e2e

# Linting
npm run lint

# Type-Checking
npm run type-check
```

## 📊 API-Dokumentation

Die API-Dokumentation ist verfügbar unter `/api-docs` (Swagger UI).

### Verfügbare Endpunkte

- `POST /api/auth/[...nextauth]` - NextAuth.js Handler
- `GET /api/quiz` - Quiz-Fragen abrufen
- `POST /api/quiz/submit` - Quiz-Ergebnis einreichen
- `GET /api/dashboard` - Dashboard-Daten (Führungskräfte)
- `POST /api/webhook` - Webhook-Endpunkt

## 🚀 Deployment

### Produktionsumgebung

1. **Umgebungsvariablen setzen**
2. **Datenbank migrieren**
3. **Build erstellen**
   ```bash
   npm run build
   npm start
   ```

### Docker (optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 Entwicklung

### Projektstruktur

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Geschützte Routen
│   ├── (public)/          # Öffentliche Routen
│   └── api/               # API-Routen
├── components/             # React-Komponenten
├── lib/                    # Utility-Funktionen
├── i18n/                   # Lokalisierung
└── auth/                   # NextAuth.js Konfiguration
```

### Code-Qualität

- TypeScript strict mode
- ESLint + Prettier
- Husky pre-commit hooks
- Automatische Tests in CI/CD

## 🤝 Beitragen

1. Fork des Repositories
2. Feature-Branch erstellen
3. Änderungen committen
4. Pull Request erstellen

## 📄 Lizenz

Dieses Projekt ist proprietär und nicht zur öffentlichen Nutzung bestimmt.

## 🆘 Support

Bei Fragen oder Problemen wenden Sie sich an das Entwicklungsteam.

---

**Entwickelt mit ❤️ für ISO 27001-konforme Informationssicherheit**
