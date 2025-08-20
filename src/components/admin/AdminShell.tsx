"use client";

// Deutsch: Admin-Shell mit modernem Layout, Sticky Tabs und Sektionen
// English: Admin shell with modern layout, sticky tabs and sections

import { useState, useEffect } from "react";

type TabKey = 'overview' | 'catalog' | 'users' | 'roles' | 'groups' | 'access' | 'saml';

type Props = {
  initial?: TabKey;
  sections: Record<TabKey, { title: string; description?: string; content: React.ReactNode }>;
};

export default function AdminShell({ initial = 'overview', sections }: Props) {
  const [active, setActive] = useState<TabKey>(initial);

  useEffect(() => {
    // Hash navigation support
    const hash = (window.location.hash || '').replace('#','');
    if (hash && sections[hash as TabKey]) setActive(hash as TabKey);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', `#${active}`);
  }, [active]);

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: 'Übersicht' },
    { key: 'catalog', label: 'Katalog' },
    { key: 'users', label: 'Benutzer' },
    { key: 'roles', label: 'Rollen' },
    { key: 'groups', label: 'Gruppen' },
    { key: 'access', label: 'Seitenrechte' },
    { key: 'saml', label: 'SAML' },
  ];

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="sticky top-0 z-20 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Administration</h1>
            <p className="text-sm text-gray-600 hidden md:block">Verwalte Fragenkatalog, Nutzer, Rollen, Gruppen, Seitenrechte und SAML</p>
          </div>
          <div className="hidden md:flex gap-2">
            <a href="/api-docs" className="px-3 py-1.5 border rounded hover:bg-gray-50 text-sm">API Docs</a>
            <a href="/docs" className="px-3 py-1.5 border rounded hover:bg-gray-50 text-sm">Dokumentation</a>
          </div>
        </div>
        <nav className="border-t">
          <div className="max-w-6xl mx-auto px-2 md:px-4 overflow-auto">
            <div className="flex gap-2 py-2">
              {tabs.map(t => (
                <button key={t.key}
                  onClick={()=>setActive(t.key)}
                  className={`px-3 py-1.5 rounded-md text-sm whitespace-nowrap ${active===t.key? 'bg-black text-white' : 'hover:bg-gray-100'}`}
                >{t.label}</button>
              ))}
            </div>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Overview cards */}
        {active === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(['catalog','users','roles','groups','access','saml'] as TabKey[]).map(k => (
              <button key={k} onClick={()=>setActive(k)} className="rounded-xl border bg-white p-4 text-left hover:shadow-md transition-shadow">
                <div className="text-sm text-gray-500">{sections[k].title}</div>
                <div className="text-xs text-gray-600 mt-1 line-clamp-2">{sections[k].description}</div>
              </button>
            ))}
          </div>
        )}

        {/* Active section */}
        {active !== 'overview' && (
          <section className="space-y-3">
            <div>
              <h2 className="text-lg font-semibold">{sections[active].title}</h2>
              {sections[active].description && (
                <p className="text-sm text-gray-600">{sections[active].description}</p>
              )}
            </div>
            <div className="rounded-xl border bg-white p-4">
              {sections[active].content}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}


