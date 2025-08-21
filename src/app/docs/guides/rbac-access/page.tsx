export default function RbacAccessDocs() {
  return (
    <main className="min-h-dvh bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl font-semibold">RBAC & Access Control</h1>
          <p className="text-sm text-gray-600">Rollen, Gruppen und Seitenrechte verwalten</p>
        </header>
        
        <div className="bg-white rounded-lg border p-6 space-y-6">
          <section>
            <h2 className="text-lg font-semibold mb-3">Übersicht</h2>
            <p className="text-gray-700">
              Das Role-Based Access Control (RBAC) System ermöglicht es, den Zugriff auf verschiedene 
              Bereiche der Anwendung basierend auf Benutzerrollen und Gruppen zu steuern. 
              Dies ist essentiell für die ISO 27001-Konformität.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Verfügbare Rollen</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-medium text-red-900 mb-2">admin</h3>
                  <p className="text-sm text-red-800">
                    Vollzugriff auf alle Funktionen der Anwendung. Kann Benutzer, Rollen, 
                    Gruppen und Seitenrechte verwalten.
                  </p>
                  <div className="mt-2 text-xs text-red-700">
                    <strong>Zugriff:</strong> Alle Seiten und Funktionen
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-medium text-blue-900 mb-2">fuehrungskraft</h3>
                  <p className="text-sm text-blue-800">
                    Zugriff auf Dashboard, Berichte und Übersichten. Kann Ergebnisse 
                    aller Mitarbeiter einsehen.
                  </p>
                  <div className="mt-2 text-xs text-blue-700">
                    <strong>Zugriff:</strong> Dashboard, Berichte, Übersichten
                  </div>
                </div>
                
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h3 className="font-medium text-purple-900 mb-2">iso-auditor</h3>
                  <p className="text-sm text-purple-800">
                    Spezialrolle für ISO-Audits. Kann alle Quiz-Ergebnisse einsehen 
                    und Compliance-Berichte erstellen.
                  </p>
                  <div className="mt-2 text-xs text-purple-700">
                    <strong>Zugriff:</strong> Quiz-Ergebnisse, Compliance-Berichte
                  </div>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-medium text-green-900 mb-2">mitarbeiter</h3>
                  <p className="text-sm text-green-800">
                    Standardrolle für normale Mitarbeiter. Kann an Quizzes teilnehmen 
                    und eigene Ergebnisse einsehen.
                  </p>
                  <div className="mt-2 text-xs text-green-700">
                    <strong>Zugriff:</strong> Quiz, Eigenes Dashboard
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Gruppen-Management</h2>
            <div className="space-y-3">
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <h3 className="font-medium text-indigo-900 mb-2">Gruppen erstellen und verwalten:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-indigo-800">
                  <li>Gehen Sie zu <strong>Administration → Gruppen</strong></li>
                  <li>Klicken Sie auf <strong>Neue Gruppe</strong></li>
                  <li>Geben Sie einen Namen und eine Beschreibung ein</li>
                  <li>Fügen Sie Mitglieder hinzu (Benutzer oder andere Gruppen)</li>
                  <li>Weisen Sie Rollen zu</li>
                </ol>
              </div>
              
              <div className="bg-white border rounded-lg p-4">
                <h3 className="font-medium mb-3">Beispiel-Gruppenstruktur:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span><strong>IT-Abteilung</strong> → admin, fuehrungskraft</span>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>IT-Support → mitarbeiter</span>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>IT-Entwicklung → mitarbeiter</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span><strong>Compliance-Team</strong> → iso-auditor, fuehrungskraft</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span><strong>Alle Mitarbeiter</strong> → mitarbeiter</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Seitenrechte verwalten</h2>
            <div className="space-y-3">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h3 className="font-medium text-yellow-900 mb-2">Seitenzugriff konfigurieren:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-yellow-800">
                  <li>Gehen Sie zu <strong>Administration → Seitenrechte</strong></li>
                  <li>Geben Sie den Pfad ein (z.B. <code className="bg-yellow-100 px-1 rounded">/admin</code>)</li>
                  <li>Wählen Sie die erlaubten Rollen aus</li>
                  <li>Speichern Sie die Konfiguration</li>
                </ol>
              </div>
              
              <div className="bg-white border rounded-lg p-4">
                <h3 className="font-medium mb-3">Standard-Seitenrechte:</h3>
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="bg-gray-50 p-2 rounded">
                      <code className="text-blue-600">/</code>
                      <p className="text-gray-600">Startseite - Alle Rollen</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <code className="text-blue-600">/quiz</code>
                      <p className="text-gray-600">Quiz - mitarbeiter, fuehrungskraft, iso-auditor</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <code className="text-blue-600">/dashboard</code>
                      <p className="text-gray-600">Dashboard - Alle authentifizierten Benutzer</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <code className="text-blue-600">/admin</code>
                      <p className="text-gray-600">Administration - admin</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <code className="text-blue-600">/docs</code>
                      <p className="text-gray-600">Dokumentation - Alle Rollen</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <code className="text-blue-600">/api-docs</code>
                      <p className="text-gray-600">API-Dokumentation - admin, fuehrungskraft</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Rollen zuweisen</h2>
            <div className="space-y-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <h3 className="font-medium text-emerald-900 mb-2">Rollen verwalten:</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-emerald-800">
                  <li>Gehen Sie zu <strong>Administration → Rollen</strong></li>
                  <li>Wählen Sie einen Benutzer oder eine Gruppe aus</li>
                  <li>Klicken Sie auf <strong>Rolle zuweisen</strong></li>
                  <li>Wählen Sie die gewünschte Rolle aus</li>
                  <li>Bestätigen Sie die Zuweisung</li>
                </ol>
              </div>
              
              <div className="bg-white border rounded-lg p-4">
                <h3 className="font-medium mb-3">Rollen-Hierarchie:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
                    <span><strong>admin</strong> - Höchste Berechtigung</span>
                  </div>
                  <div className="flex items-center gap-2 ml-6">
                    <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">F</div>
                    <span><strong>fuehrungskraft</strong> - Führungsberechtigungen</span>
                  </div>
                  <div className="flex items-center gap-2 ml-6">
                    <div className="w-3 h-3 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">I</div>
                    <span><strong>iso-auditor</strong> - Audit-Berechtigungen</span>
                  </div>
                  <div className="flex items-center gap-2 ml-6">
                    <div className="w-3 h-3 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">M</div>
                    <span><strong>mitarbeiter</strong> - Basis-Berechtigungen</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Dynamische Navigation</h2>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">Automatische Menü-Filterung:</h3>
                <p className="text-sm text-blue-800 mb-3">
                  Die Navigation wird automatisch basierend auf den Benutzerberechtigungen gefiltert. 
                  Benutzer sehen nur die Menüpunkte, auf die sie zugreifen können.
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-blue-800">
                  <li><strong>Automatisch:</strong> Menüpunkte werden basierend auf Rollen gefiltert</li>
                  <li><strong>Echtzeit:</strong> Änderungen werden sofort in der Navigation sichtbar</li>
                  <li><strong>Sicher:</strong> Middleware blockiert unbefugte Zugriffe</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Middleware & Sicherheit</h2>
            <div className="space-y-3">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="font-medium text-red-900 mb-2">Automatische Zugriffskontrolle:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-red-800">
                  <li><strong>Route Protection:</strong> Alle geschützten Routen werden automatisch überprüft</li>
                  <li><strong>Role Validation:</strong> Rollen werden bei jedem Seitenaufruf validiert</li>
                  <li><strong>Access Denied:</strong> Unbefugte Zugriffe werden mit 403 Forbidden beantwortet</li>
                  <li><strong>Audit Logging:</strong> Alle Zugriffsversuche werden protokolliert</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">Best Practices</h2>
            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-medium text-green-900 mb-2">Empfohlene Vorgehensweise:</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-green-800">
                  <li><strong>Least Privilege:</strong> Geben Sie nur die minimal notwendigen Berechtigungen</li>
                  <li><strong>Gruppen-basiert:</strong> Weisen Sie Rollen Gruppen zu, nicht einzelnen Benutzern</li>
                  <li><strong>Regelmäßige Überprüfung:</strong> Überprüfen Sie Berechtigungen regelmäßig</li>
                  <li><strong>Dokumentation:</strong> Dokumentieren Sie alle Rollen und deren Zweck</li>
                  <li><strong>Testen:</strong> Testen Sie Berechtigungen mit verschiedenen Benutzerrollen</li>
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
                  <li><strong>Zugriff verweigert:</strong> Überprüfen Sie die zugewiesenen Rollen</li>
                  <li><strong>Menüpunkte fehlen:</strong> Stellen Sie sicher, dass Seitenrechte konfiguriert sind</li>
                  <li><strong>Gruppen nicht synchronisiert:</strong> Führen Sie eine SAML-Synchronisation durch</li>
                  <li><strong>Rollen nicht wirksam:</strong> Überprüfen Sie die Middleware-Konfiguration</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3">API-Zugriff</h2>
            <div className="space-y-3">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h3 className="font-medium text-purple-900 mb-2">API-Berechtigungen:</h3>
                <p className="text-sm text-purple-800 mb-3">
                  Alle API-Endpunkte respektieren die RBAC-Berechtigungen. Admin-Endpunkte 
                  erfordern die admin-Rolle.
                </p>
                <div className="bg-white border rounded p-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-medium mb-2">Öffentliche APIs:</h4>
                      <ul className="space-y-1">
                        <li>• <code>GET /api/quiz</code> - Quiz abrufen</li>
                        <li>• <code>POST /api/quiz/submit</code> - Quiz einreichen</li>
                        <li>• <code>GET /api/dashboard</code> - Eigenes Dashboard</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Admin-APIs (admin-Rolle):</h4>
                      <ul className="space-y-1">
                        <li>• <code>GET /api/admin/*</code> - Alle Admin-Endpunkte</li>
                        <li>• <code>POST /api/admin/*</code> - Admin-Operationen</li>
                        <li>• <code>PUT /api/admin/*</code> - Admin-Updates</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

