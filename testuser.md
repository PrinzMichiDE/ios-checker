Als Führungskraft einloggen (fuehrungskraft / Fuehrung!123456)
Als ISO-Auditor einloggen (iso-auditor / Auditor!123456)
Als Admin einloggen (admin / ChangeMe!123456)


# NextAuth Konfiguration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

# Azure Entra ID (OAuth) - Optional, nur wenn OAuth genutzt werden soll
AZURE_AD_CLIENT_ID=
AZURE_AD_CLIENT_SECRET=
AZURE_AD_TENANT_ID=

# Basic Auth Konfiguration
# Serverseitig: Credentials-Provider aktivieren/deaktivieren
AUTH_BASIC_ENABLED=true

# Clientseitig: Basic-Form sichtbar/unsichtbar
NEXT_PUBLIC_AUTH_BASIC_ENABLED=true

# Demo-Login für Development (optional, nicht in Produktion nutzen!)
BASIC_AUTH_USERNAME=testuser
BASIC_AUTH_PASSWORD=ChangeMe!123456

# Vorbelegung der Login-Felder (nur in Development)
NEXT_PUBLIC_BASIC_AUTH_DEFAULT_USERNAME=testuser
NEXT_PUBLIC_BASIC_AUTH_DEFAULT_PASSWORD=ChangeMe!123456

# Datenbank
DATABASE_URL=file:./dev.db

# Verschlüsselung
ENCRYPTION_KEY=

# Webhook-Sicherheit
WEBHOOK_HMAC_SECRET=dein-webhook-hmac-secret-mindestens-32-zeichen

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=100

# Optional: Monitoring
SENTRY_DSN=
N8N_CHAT_URL=