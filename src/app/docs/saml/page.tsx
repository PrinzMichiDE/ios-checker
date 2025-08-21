export default function SamlDocs() {
  return (
    <main className="min-h-dvh bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl font-semibold">SAML-Konfiguration</h1>
          <p className="text-sm text-gray-600">SAML-Setup und Gruppen-Mapping</p>
        </header>
        
        <div className="bg-white rounded-lg border p-6 space-y-6">
          <section>
            <h2 className="text-lg font-semibold mb-3">Übersicht</h2>
            <p className="text-gray-700">
              SAML (Security Assertion Markup Language) ermöglicht die Single Sign-On (SSO) 
              Integration mit Ihrem Identity Provider (IdP). Benutzer können sich über ihre 
              Unternehmens-Identität anmelden.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 1: IdP konfigurieren</h2>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">In Ihrem Identity Provider:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                  <li>Erstellen Sie eine neue Service Provider (SP) Konfiguration</li>
                  <li>Geben Sie die Entity ID ein: <code className="bg-blue-100 px-1 rounded">https://ihre-domain.com</code></li>
                  <li>Fügen Sie die Assertion Consumer Service URL hinzu: <code className="bg-blue-100 px-1 rounded">https://ihre-domain.com/api/auth/callback/saml</code></li>
                  <li>Konfigurieren Sie die Attribute-Mapping</li>
                </ol>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 2: SAML-Metadaten exportieren</h2>
            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-medium text-green-900 mb-2">Von Ihrem IdP:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-green-800">
                  <li>Exportieren Sie die SAML-Metadaten (XML-Datei)</li>
                  <li>Notieren Sie sich die Single Sign-On URL</li>
                  <li>Kopieren Sie das X.509-Zertifikat</li>
                  <li>Notieren Sie sich den Issuer/Entity ID</li>
                </ol>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 3: SAML in der Admin-UI konfigurieren</h2>
            <div className="space-y-3">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h3 className="font-medium text-purple-900 mb-2">In der Administration:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-purple-800">
                  <li>Gehen Sie zu <strong>Administration → SAML</strong></li>
                  <li>Aktivieren Sie SAML</li>
                  <li>Geben Sie die IdP-URL ein</li>
                  <li>Fügen Sie den Issuer hinzu</li>
                  <li>Kopieren Sie das X.509-Zertifikat</li>
                  <li>Konfigurieren Sie das Gruppen-Mapping</li>
                </ol>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 4: Gruppen-Mapping konfigurieren</h2>
            <div className="space-y-3">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h3 className="font-medium text-yellow-900 mb-2">Attribute-Mapping:</h3>
                <p className="text-sm text-yellow-800 mb-3">
                  Konfigurieren Sie, wie SAML-Attribute auf lokale Rollen gemappt werden:
                </p>
                <div className="bg-white border rounded p-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-medium mb-2">SAML-Attribute:</h4>
                      <ul className="space-y-1">
                        <li>• <code>groups</code> - Gruppenliste</li>
                        <li>• <code>email</code> - E-Mail-Adresse</li>
                        <li>• <code>name</code> - Anzeigename</li>
                        <li>• <code>employeeID</code> - Mitarbeiter-ID</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Lokale Rollen:</h4>
                      <ul className="space-y-1">
                        <li>• <code>admin</code> - Administrator</li>
                        <li>• <code>fuehrungskraft</code> - Führungskraft</li>
                        <li>• <code>iso-auditor</code> - ISO-Auditor</li>
                        <li>• <code>mitarbeiter</code> - Mitarbeiter</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Schritt 5: .env konfigurieren</h2>
            <div className="bg-gray-50 border rounded-lg p-4">
              <p className="text-sm text-gray-700 mb-3">Fügen Sie diese Variablen zu Ihrer .env-Datei hinzu:</p>
              <div className="bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
                <pre className="text-sm">
{`# SAML-Konfiguration
SAML_ENABLED=true
SAML_ENTRYPOINT=https://ihre-idp.com/sso
SAML_ISSUER=https://ihre-domain.com
SAML_CERT="-----BEGIN CERTIFICATE-----
Ihr-X509-Zertifikat-hier
-----END CERTIFICATE-----"

# NextAuth
NEXTAUTH_URL=https://ihre-domain.com
NEXTAUTH_SECRET=ihr-nextauth-secret

# Optional: Basic Auth deaktivieren
AUTH_BASIC_ENABLED=false`}
                </pre>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Verfügbare Umgebungsvariablen</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">SAML-spezifisch:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">SAML_ENABLED</code>
                    <p className="text-gray-600">SAML aktivieren (true/false)</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">SAML_ENTRYPOINT</code>
                    <p className="text-gray-600">IdP Single Sign-On URL</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">SAML_ISSUER</code>
                    <p className="text-gray-600">Entity ID der Anwendung</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">SAML_CERT</code>
                    <p className="text-gray-600">X.509-Zertifikat des IdP</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Allgemein:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">NEXTAUTH_URL</code>
                    <p className="text-gray-600">Basis-URL Ihrer Anwendung</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <code className="text-blue-600">NEXTAUTH_SECRET</code>
                    <p className="text-gray-600">Zufälliger String für JWT-Signierung</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Gruppen-Mapping Beispiele</h2>
            <div className="space-y-3">
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <h3 className="font-medium text-indigo-900 mb-2">Beispiel-Konfigurationen:</h3>
                <div className="space-y-3">
                  <div className="bg-white border rounded p-3">
                    <h4 className="font-medium text-sm mb-2">Azure AD / Entra ID:</h4>
                    <div className="text-sm space-y-1">
                      <p><strong>SAML-Attribut:</strong> <code>http://schemas.microsoft.com/ws/2008/06/identity/claims/groups</code></p>
                      <p><strong>Mapping:</strong> <code>IT-Admin → admin</code>, <code>Management → fuehrungskraft</code></p>
                    </div>
                  </div>
                  
                  <div className="bg-white border rounded p-3">
                    <h4 className="font-medium text-sm mb-2">Active Directory:</h4>
                    <div className="text-sm space-y-1">
                      <p><strong>SAML-Attribut:</strong> <code>memberOf</code></p>
                      <p><strong>Mapping:</strong> <code>CN=ISO-Auditors → iso-auditor</code></p>
                    </div>
                  </div>
                  
                  <div className="bg-white border rounded p-3">
                    <h4 className="font-medium text-sm mb-2">Okta:</h4>
                    <div className="text-sm space-y-1">
                      <p><strong>SAML-Attribut:</strong> <code>groups</code></p>
                      <p><strong>Mapping:</strong> <code>iso-check-admin → admin</code></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Synchronisation</h2>
            <div className="space-y-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <h3 className="font-medium text-emerald-900 mb-2">Automatische Synchronisation:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-emerald-800">
                  <li><strong>Manueller Trigger:</strong> Über den "Synchronisieren"-Button in der Admin-UI</li>
                  <li><strong>Automatisch:</strong> Bei jeder SAML-Anmeldung werden Benutzerdaten aktualisiert</li>
                  <li><strong>Gruppen:</strong> Gruppenmitgliedschaften werden bei der Synchronisation aktualisiert</li>
                  <li><strong>Rollen:</strong> Rollen werden basierend auf dem Gruppen-Mapping zugewiesen</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Troubleshooting</h2>
            <div className="space-y-3">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h3 className="font-medium text-orange-900 mb-2">Häufige Probleme:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-orange-800">
                  <li><strong>Certificate validation failed:</strong> Überprüfen Sie das X.509-Zertifikat</li>
                  <li><strong>Invalid signature:</strong> Stellen Sie sicher, dass der IdP die Responses signiert</li>
                  <li><strong>Attribute mapping:</strong> Überprüfen Sie die SAML-Attribute im IdP</li>
                  <li><strong>Clock skew:</strong> Stellen Sie sicher, dass die Uhren synchronisiert sind</li>
                  <li><strong>Groups not syncing:</strong> Überprüfen Sie das Gruppen-Mapping und Admin Consent</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Sicherheitshinweise</h2>
            <div className="space-y-3">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="font-medium text-red-900 mb-2">Wichtige Sicherheitsaspekte:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-red-800">
                  <li><strong>HTTPS erforderlich:</strong> SAML funktioniert nur über verschlüsselte Verbindungen</li>
                  <li><strong>Zertifikat-Rotation:</strong> Planen Sie regelmäßige Zertifikatserneuerungen</li>
                  <li><strong>Audit-Logging:</strong> Alle SAML-Authentifizierungen werden protokolliert</li>
                  <li><strong>Session-Management:</strong> SAML-Sessions haben Timeouts und können widerrufen werden</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

