"use client";

// Deutsch: Benutzerverwaltung (Listen, anlegen, Rolle/Passwort ändern, löschen)
// English: User management (list, create, update role/password, delete)

import { useEffect, useState } from "react";
import { useCsrf } from "@/hooks/useCsrf";

type User = { id: number; username: string; role: string };

export default function UsersManager() {
  const { csrfHeader } = useCsrf();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newUser, setNewUser] = useState({ username: "", password: "", role: "mitarbeiter" });

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Fehler");
      setUsers(data.data || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unbekannter Fehler");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchUsers(); }, []);

  async function createUser() {
    setError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...csrfHeader },
        body: JSON.stringify(newUser),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Fehler");
      setNewUser({ username: "", password: "", role: "mitarbeiter" });
      fetchUsers();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unbekannter Fehler");
    }
  }

  async function updateRole(id: number, role: string) {
    setError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...csrfHeader },
        body: JSON.stringify({ id, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Fehler");
      fetchUsers();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unbekannter Fehler");
    }
  }

  async function resetPassword(id: number) {
    const pw = prompt("Neues Passwort (>=12 Zeichen) / New password (>=12 chars)");
    if (!pw) return;
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...csrfHeader },
        body: JSON.stringify({ id, password: pw }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Fehler");
      alert("Passwort aktualisiert / Password updated");
    } catch (e) {
      alert(e instanceof Error ? e.message : "Unbekannter Fehler");
    }
  }

  async function deleteUser(id: number) {
    if (!confirm("Benutzer wirklich löschen? / Delete user?")) return;
    try {
      const res = await fetch("/api/admin/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", ...csrfHeader },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Fehler");
      fetchUsers();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Unbekannter Fehler");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-2">
        <div>
          <label className="text-sm">Username</label>
          <input className="block border rounded px-2 py-1" value={newUser.username} onChange={(e)=>setNewUser({...newUser, username:e.target.value})} />
        </div>
        <div>
          <label className="text-sm">Passwort</label>
          <input className="block border rounded px-2 py-1" type="password" value={newUser.password} onChange={(e)=>setNewUser({...newUser, password:e.target.value})} />
        </div>
        <div>
          <label className="text-sm">Rolle</label>
          <select className="block border rounded px-2 py-1" value={newUser.role} onChange={(e)=>setNewUser({...newUser, role:e.target.value})}>
            <option value="mitarbeiter">mitarbeiter</option>
            <option value="fuehrungskraft">fuehrungskraft</option>
            <option value="iso-auditor">iso-auditor</option>
            <option value="admin">admin</option>
          </select>
        </div>
        <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={createUser}>Anlegen</button>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="border rounded">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Username</th>
              <th className="text-left p-2">Rolle</th>
              <th className="text-left p-2">Aktionen</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="p-2" colSpan={4}>Lade...</td></tr>
            ) : (
              users.map(u => (
                <tr key={u.id} className="border-t">
                  <td className="p-2">{u.id}</td>
                  <td className="p-2">{u.username}</td>
                  <td className="p-2">
                    <select className="border rounded px-2 py-1" value={u.role} onChange={(e)=>updateRole(u.id, e.target.value)}>
                      <option value="mitarbeiter">mitarbeiter</option>
                      <option value="fuehrungskraft">fuehrungskraft</option>
                      <option value="iso-auditor">iso-auditor</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="p-2 space-x-2">
                    <button className="px-2 py-1 border rounded" onClick={()=>resetPassword(u.id)}>Passwort</button>
                    <button className="px-2 py-1 border rounded" onClick={()=>deleteUser(u.id)}>Löschen</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}



