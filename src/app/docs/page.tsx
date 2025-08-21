export default function DocsIndex() {
  return (
    <main className="min-h-dvh bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl font-semibold">Dokumentation</h1>
          <p className="text-sm text-gray-600">Guides, Referenzen und Konfiguration</p>
        </header>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/docs/entra-id" className="block rounded-xl border bg-white p-4 hover:shadow-md transition-shadow">
            <h2 className="font-medium">Azure Entra ID – Einrichtung</h2>
            <p className="text-sm text-gray-600">OAuth-Konfiguration und .env Hinweise</p>
          </a>
          <a href="/docs/saml" className="block rounded-xl border bg-white p-4 hover:shadow-md transition-shadow">
            <h2 className="font-medium">SAML-Konfiguration</h2>
            <p className="text-sm text-gray-600">SAML-Setup und Gruppen-Mapping</p>
          </a>
          <a href="/docs/guides/rbac-access" className="block rounded-xl border bg-white p-4 hover:shadow-md transition-shadow">
            <h2 className="font-medium">RBAC & Access</h2>
            <p className="text-sm text-gray-600">Rollen, Gruppen und Seitenrechte</p>
          </a>
          <a href="/api-docs" className="block rounded-xl border bg-white p-4 hover:shadow-md transition-shadow">
            <h2 className="font-medium">API-Dokumentation</h2>
            <p className="text-sm text-gray-600">Swagger UI</p>
          </a>
        </section>
      </div>
    </main>
  );
}



