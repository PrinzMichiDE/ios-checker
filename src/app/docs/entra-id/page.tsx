export default function EntraIdDocs() {
  return (
    <main className="min-h-dvh bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl font-semibold">Azure Entra ID – Einrichtung</h1>
          <p className="text-sm text-gray-600">OAuth-Konfiguration und .env Hinweise</p>
        </header>
        
        <div className="bg-white rounded-lg border p-6 space-y-6">
          <section>
            <h2 className="text-lg font-semibold mb-3">Übersicht</h2>
            <p className="text-gray-700">
              Diese Anwendung unterstützt die Authentifizierung über Azure Entra ID (ehemals Azure AD) 
              mit OAuth 2.0. Benutzer können sich mit ihren Unternehmens-Credentials anmelden.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 1: Azure App Registration</h2>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">Im Azure Portal:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                  <li>Gehen Sie zu <code className="bg-blue-100 px-1 rounded">Azure Portal → Azure Active Directory → App registrations</code></li>
                  <li>Klicken Sie auf <strong>New registration</strong></li>
                  <li>Geben Sie einen Namen ein (z.B. "ISO-Check App")</li>
                  <li>Wählen Sie <strong>Accounts in this organizational directory only</strong></li>
                  <li>Klicken Sie auf <strong>Register</strong></li>
                </ol>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 2: Redirect URI konfigurieren</h2>
            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-medium text-green-900 mb-2">Authentication konfigurieren:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-green-800">
                  <li>Gehen Sie zu <strong>Authentication</strong> im linken Menü</li>
                  <li>Klicken Sie auf <strong>Add a platform</strong></li>
                  <li>Wählen Sie <strong>Web</strong></li>
                  <li>Fügen Sie diese Redirect URIs hinzu:</li>
                </ol>
                <div className="mt-3 bg-white border rounded p-3">
                  <code className="text-sm">
                    http://localhost:3000/api/auth/callback/azure-ad<br/>
                    https://ihre-domain.com/api/auth/callback/azure-ad
                  </code>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 3: Client Secret erstellen</h2>
            <div className="space-y-3">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h3 className="font-medium text-yellow-900 mb-2">Certificates & secrets:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-yellow-800">
                  <li>Gehen Sie zu <strong>Certificates & secrets</strong></li>
                  <li>Klicken Sie auf <strong>New client secret</strong></li>
                  <li>Geben Sie eine Beschreibung ein</li>
                  <li>Wählen Sie einen Ablaufzeitraum</li>
                  <li><strong>Wichtig:</strong> Kopieren Sie den Secret Value sofort!</li>
                </ol>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 4: .env konfigurieren</h2>
            <div className="bg-gray-50 border rounded-lg p-4">
              <p className="text-sm text-gray-700 mb-3">Fügen Sie diese Variablen zu Ihrer .env-Datei hinzu:</p>
              <div className="bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
                <pre className="text-sm">
{`# Azure Entra ID OAuth
AZURE_AD_CLIENT_ID=ihre-client-id
AZURE_AD_CLIENT_SECRET=ihr-client-secret
AZURE_AD_TENANT_ID=ihre-tenant-id

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=ihr-nextauth-secret

# Optional: Basic Auth deaktivieren
AUTH_BASIC_ENABLED=false`}
                </pre>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 5: Berechtigungen konfigurieren</h2>
            <div className="space-y-3">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h3 className="font-medium text-purple-900 mb-2">API permissions:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-purple-800">
                  <li>Gehen Sie zu <strong>API permissions</strong></li>
                  <li>Klicken Sie auf <strong>Add a permission</strong></li>
                  <li>Wählen Sie <strong>Microsoft Graph</strong></li>
                  <li>Wählen Sie <strong>Delegated permissions</strong></li>
                  <li>Fügen Sie diese Berechtigungen hinzu:</li>
                </ol>
                <div className="mt-3 bg-white border rounded p-3">
                  <ul className="text-sm space-y-1">
                    <li>• <code>User.Read</code> - Benutzerprofil lesen</li>
                    <li>• <code>GroupMember.Read.All</code> - Gruppenmitgliedschaften lesen</li>
                    <li>• <code>User.ReadBasic.All</code> - Basis-Informationen aller Benutzer</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 6: Admin Consent</h2>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-medium text-red-900 mb-2">Wichtig für Gruppenberechtigungen:</h3>
              <p className="text-sm text-red-800">
                Nach dem Hinzufügen der API-Berechtigungen müssen Sie auf <strong>Grant admin consent</strong> 
                klicken, damit die Anwendung auf Gruppeninformationen zugreifen kann.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Verfügbare Umgebungsvariablen</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Erforderlich:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">AZURE_AD_CLIENT_ID</code>
                    <p className="text-gray-600">Client ID aus der App Registration</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">AZURE_AD_CLIENT_SECRET</code>
                    <p className="text-gray-600">Client Secret aus Certificates & secrets</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">AZURE_AD_TENANT_ID</code>
                    <p className="text-gray-600">Tenant ID (Directory ID)</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">NEXTAUTH_SECRET</code>
                    <p className="text-gray-600">Zufälliger String für JWT-Signierung</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Optional:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">NEXTAUTH_URL</code>
                    <p className="text-gray-600">Basis-URL Ihrer Anwendung</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">AUTH_BASIC_ENABLED</code>
                    <p className="text-gray-600">Basic Auth aktivieren (true/false)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Troubleshooting</h2>
            <div className="space-y-3">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h3 className="font-medium text-orange-900 mb-2">Häufige Probleme:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-orange-800">
                  <li><strong>Redirect URI mismatch:</strong> Stellen Sie sicher, dass die URIs exakt übereinstimmen</li>
                  <li><strong>Invalid client:</strong> Überprüfen Sie Client ID und Secret</li>
                  <li><strong>Insufficient permissions:</strong> Admin Consent für Gruppenberechtigungen erforderlich</li>
                  <li><strong>Token validation failed:</strong> Überprüfen Sie NEXTAUTH_SECRET</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

