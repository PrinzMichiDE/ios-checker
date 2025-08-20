"use client";

// Deutsch: Seitenrechte (Pfade und erlaubte Rollen) - Alle verfügbaren Seiten mit aktuellen Rollen anzeigen
// English: Page access management - Show all available pages with current roles

import { useEffect, useMemo, useState } from "react";
import { useCsrf } from "@/hooks/useCsrf";
import { ShieldCheckIcon, PlusIcon, PencilIcon, TrashIcon, EyeIcon } from "lucide-react";

type AccessItem = { id: number; path: string; roles: string[] };

type Role = { id: number; name: string };

// Alle verfügbaren Seiten in der Anwendung
const AVAILABLE_PAGES = [
  { path: "/", name: "Startseite", description: "Hauptseite der Anwendung" },
  { path: "/login", name: "Anmeldung", description: "Login-Seite für Benutzer" },
  { path: "/dashboard", name: "Dashboard", description: "Übersicht und Statistiken" },
  { path: "/quiz", name: "Quiz", description: "Wissens-Check Quiz" },
  { path: "/admin", name: "Administration", description: "Admin-Bereich" },
  { path: "/admin#catalog", name: "Fragenkatalog", description: "Fragen verwalten" },
  { path: "/admin#users", name: "Benutzer", description: "Benutzer verwalten" },
  { path: "/admin#roles", name: "Rollen", description: "Rollen verwalten" },
  { path: "/admin#groups", name: "Gruppen", description: "Gruppen verwalten" },
  { path: "/admin#access", name: "Seitenrechte", description: "Zugriffsrechte verwalten" },
  { path: "/admin#saml", name: "SAML", description: "SAML-Konfiguration" },
  { path: "/docs", name: "Dokumentation", description: "Projektdokumentation" },
  { path: "/api-docs", name: "API Docs", description: "API-Dokumentation" },
  { path: "/profile", name: "Profil", description: "Benutzerprofil bearbeiten" },
  { path: "/settings", name: "Einstellungen", description: "Benutzereinstellungen" },
  { path: "/mfa", name: "MFA", description: "Multi-Faktor-Authentifizierung" },
];

export default function AccessManager() {
  const { csrfHeader } = useCsrf();
  const [items, setItems] = useState<AccessItem[]>([]);
  const [path, setPath] = useState("");
  const [rolesInput, setRolesInput] = useState<string[]>([]);
  const [allRoles, setAllRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/page-access");
      const data = await res.json();
      setItems(data.data || []);
      
      const r = await fetch("/api/admin/roles");
      const dr = await r.json();
      setAllRoles(dr.data || []);
    } catch (error) {
      console.error("Fehler beim Laden:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function save() {
    if (!path.trim() || rolesInput.length === 0) {
      alert("Pfad und mindestens eine Rolle sind erforderlich");
      return;
    }

    try {
      const res = await fetch("/api/admin/page-access", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...csrfHeader },
        body: JSON.stringify({ path, roles: rolesInput })
      });
      const data = await res.json();
      
      if (res.ok) {
        setPath("");
        setRolesInput([]);
        setShowAddForm(false);
        await load();
      } else {
        alert(data?.error || "Fehler beim Speichern");
      }
    } catch (error) {
      alert("Fehler beim Speichern");
    }
  }

  async function deleteAccess(pathToDelete: string) {
    if (!confirm(`Möchten Sie den Zugriff auf "${pathToDelete}" wirklich löschen?`)) return;
    
    try {
      const res = await fetch('/api/admin/page-access', { 
        method: 'DELETE', 
        headers: { 'Content-Type': 'application/json', ...csrfHeader }, 
        body: JSON.stringify({ path: pathToDelete }) 
      });
      const data = await res.json();
      
      if (res.ok) {
        await load();
      } else {
        alert(data?.error || 'Fehler beim Löschen');
      }
    } catch (error) {
      alert('Fehler beim Löschen');
    }
  }

  // Alle Seiten mit aktuellen Zugriffsrechten
  const allPagesWithAccess = useMemo(() => {
    return AVAILABLE_PAGES.map(page => {
      const existingAccess = items.find(item => item.path === page.path);
      
      // Automatisch "admin" Rolle für alle Admin-Seiten
      let defaultRoles: string[] = [];
      if (page.path.startsWith('/admin')) {
        defaultRoles = ['admin'];
      }
      
      return {
        ...page,
        hasAccess: !!existingAccess,
        accessId: existingAccess?.id,
        roles: existingAccess?.roles || defaultRoles,
        isProtected: (existingAccess?.roles?.length || defaultRoles.length) > 0,
        isAdminPage: page.path.startsWith('/admin')
      };
    });
  }, [items]);

  // Gruppiere Seiten nach Kategorien
  const groupedPages = useMemo(() => {
    const groups = {
      public: allPagesWithAccess.filter(p => !p.isProtected && !p.isAdminPage),
      protected: allPagesWithAccess.filter(p => p.isProtected && !p.isAdminPage),
      admin: allPagesWithAccess.filter(p => p.isAdminPage),
      other: allPagesWithAccess.filter(p => !p.path.startsWith('/admin') && p.isProtected)
    };
    return groups;
  }, [allPagesWithAccess]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <ShieldCheckIcon className="w-5 h-5 text-blue-600" />
              Seitenrechte verwalten
            </h3>
            <p className="text-sm text-gray-600">
              Definieren Sie, welche Rollen auf welche Seiten zugreifen können
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusIcon className="w-4 h-4" />
            Neue Regel
          </button>
        </div>

        {/* Übersicht */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600">{allPagesWithAccess.length}</div>
            <div className="text-sm text-blue-700">Seiten gesamt</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600">{groupedPages.public.length}</div>
            <div className="text-sm text-green-700">Öffentlich</div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-orange-600">{groupedPages.protected.length}</div>
            <div className="text-sm text-orange-700">Geschützt</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-red-600">{groupedPages.admin.length}</div>
            <div className="text-sm text-red-700">Admin-Only</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-600">{allRoles.length}</div>
            <div className="text-sm text-purple-700">Verfügbare Rollen</div>
          </div>
        </div>
      </div>

      {/* Neue Regel hinzufügen */}
      {showAddForm && (
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold">Neue Zugriffsregel erstellen</h4>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Seite auswählen
              </label>
              <select
                value={path}
                onChange={(e) => setPath(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seite auswählen...</option>
                {AVAILABLE_PAGES.map(page => (
                  <option key={page.path} value={page.path}>
                    {page.name} ({page.path})
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rollen auswählen
              </label>
              <div className="grid grid-cols-2 gap-2 p-3 border border-gray-300 rounded-lg max-h-32 overflow-y-auto">
                {allRoles.map(role => (
                  <label key={role.id} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={rolesInput.includes(role.name)}
                      onChange={(e) => {
                        setRolesInput(prev => 
                          e.target.checked 
                            ? [...prev, role.name] 
                            : prev.filter(x => x !== role.name)
                        );
                      }}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-medium">{role.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Abbrechen
            </button>
            <button
              onClick={save}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Regel speichern
            </button>
          </div>
        </div>
      )}

      {/* Alle Seiten mit Zugriffsrechten */}
      <div className="bg-white rounded-lg border">
        <div className="p-6 border-b">
          <h4 className="text-lg font-semibold flex items-center gap-2">
            <EyeIcon className="w-5 h-5 text-gray-600" />
            Alle Seiten und Zugriffsrechte
          </h4>
          <p className="text-sm text-gray-600 mt-1">
            Übersicht aller verfügbaren Seiten und deren aktuelle Zugriffsberechtigungen
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left p-4 font-medium text-gray-700">Seite</th>
                <th className="text-left p-4 font-medium text-gray-700">Pfad</th>
                <th className="text-left p-4 font-medium text-gray-700">Status</th>
                <th className="text-left p-4 font-medium text-gray-700">Zugriffsberechtigte Rollen</th>
                <th className="text-left p-4 font-medium text-gray-700">Aktionen</th>
              </tr>
            </thead>
            <tbody>
              {allPagesWithAccess.map((page) => (
                <tr key={page.path} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{page.name}</div>
                    <div className="text-sm text-gray-500">{page.description}</div>
                  </td>
                  <td className="p-4">
                    <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono">
                      {page.path}
                    </code>
                  </td>
                  <td className="p-4">
                    {page.isAdminPage ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Admin-Only
                      </span>
                    ) : page.isProtected ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        Geschützt
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Öffentlich
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    {page.roles.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {page.roles.map(role => (
                          <span
                            key={role}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">Keine Einschränkungen</span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      {page.hasAccess ? (
                        <>
                          <button
                            onClick={() => {
                              setPath(page.path);
                              setRolesInput(page.roles);
                              setShowAddForm(true);
                            }}
                            className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                          >
                            <PencilIcon className="w-3 h-3" />
                            Bearbeiten
                          </button>
                          <button
                            onClick={() => deleteAccess(page.path)}
                            className="flex items-center gap-1 px-2 py-1 text-xs border border-red-300 text-red-600 rounded hover:bg-red-50 transition-colors"
                          >
                            <TrashIcon className="w-3 h-3" />
                            Löschen
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => {
                            setPath(page.path);
                            setRolesInput([]);
                            setShowAddForm(true);
                          }}
                          className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                        >
                          <PlusIcon className="w-3 h-3" />
                          Regel erstellen
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bestehende Regeln */}
      {items.length > 0 && (
        <div className="bg-white rounded-lg border">
          <div className="p-6 border-b">
            <h4 className="text-lg font-semibold">Aktive Zugriffsregeln</h4>
            <p className="text-sm text-gray-600 mt-1">
              Alle derzeit konfigurierten Seitenzugriffsregeln
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="text-left p-4 font-medium text-gray-700">Pfad</th>
                  <th className="text-left p-4 font-medium text-gray-700">Zugriffsberechtigte Rollen</th>
                  <th className="text-left p-4 font-medium text-gray-700">Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono">
                        {item.path}
                      </code>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {item.roles.map(role => (
                          <span
                            key={role}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setPath(item.path);
                            setRolesInput(item.roles);
                            setShowAddForm(true);
                          }}
                          className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                        >
                          <PencilIcon className="w-3 h-3" />
                          Bearbeiten
                        </button>
                        <button
                          onClick={() => deleteAccess(item.path)}
                          className="flex items-center gap-1 px-2 py-1 text-xs border border-red-300 text-red-600 rounded hover:bg-red-50 transition-colors"
                        >
                          <TrashIcon className="w-3 h-3" />
                          Löschen
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}


