"use client";

// Deutsch: Rollenverwaltung (Listen, anlegen, löschen)
// English: Role management (list, create, delete)

import { useEffect, useState } from "react";
import { useCsrf } from "@/hooks/useCsrf";

type Role = { id: number; name: string };

type User = { id: number; username: string };
type Group = { id: number; name: string };

export default function RolesManager() {
  const { csrfHeader } = useCsrf();
  const [roles, setRoles] = useState<Role[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [assign, setAssign] = useState({ roleName: "", targetType: "user" as "user"|"group", targetId: 0 });

  async function load() {
    const res = await fetch("/api/admin/roles");
    const data = await res.json();
    setRoles(data.data || []);
    const u = await fetch('/api/admin/users');
    const du = await u.json();
    setUsers((du.data || []).map((x:any)=>({ id:x.id, username:x.username })));
    const g = await fetch('/api/admin/groups');
    const dg = await g.json();
    setGroups((dg.data || []).map((x:any)=>({ id:x.id, name:x.name })));
  }

  useEffect(() => { load(); }, []);

  async function create() {
    setError(null);
    const res = await fetch("/api/admin/roles", { method: "POST", headers: { "Content-Type":"application/json", ...csrfHeader }, body: JSON.stringify({ name }) });
    const data = await res.json();
    if (!res.ok) { setError(data?.error || "Fehler"); return; }
    setName("");
    load();
  }

  async function remove(id: number) {
    if (!confirm("Rolle löschen?")) return;
    const res = await fetch("/api/admin/roles", { method: "DELETE", headers: { "Content-Type":"application/json", ...csrfHeader }, body: JSON.stringify({ id }) });
    const data = await res.json();
    if (!res.ok) { setError(data?.error || "Fehler"); return; }
    load();
  }

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <div>
          <label className="text-sm">Rollenname</label>
          <input className="block border rounded px-2 py-1" value={name} onChange={(e)=>setName(e.target.value)} />
        </div>
        <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={create}>Anlegen</button>
      </div>
      {error && <div className="text-sm text-red-600">{error}</div>}
      <ul className="list-disc pl-5">
        {roles.map(r => (
          <li key={r.id} className="flex items-center gap-2">
            <span>{r.name}</span>
            <button className="px-2 py-1 border rounded" onClick={()=>remove(r.id)}>Löschen</button>
          </li>
        ))}
      </ul>

      <hr />
      <h3 className="font-semibold">Rolle zuweisen / entziehen</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end">
        <div>
          <label className="text-sm">Rolle</label>
          <select className="block border rounded px-2 py-1" value={assign.roleName} onChange={(e)=>setAssign({...assign, roleName:e.target.value})}>
            <option value="">–</option>
            {roles.map(r=>(<option key={r.id} value={r.name}>{r.name}</option>))}
          </select>
        </div>
        <div>
          <label className="text-sm">Zieltyp</label>
          <select className="block border rounded px-2 py-1" value={assign.targetType} onChange={(e)=>setAssign({...assign, targetType:e.target.value as any})}>
            <option value="user">Nutzer</option>
            <option value="group">Gruppe</option>
          </select>
        </div>
        <div>
          <label className="text-sm">Ziel</label>
          {assign.targetType==='user' ? (
            <select className="block border rounded px-2 py-1" value={assign.targetId} onChange={(e)=>setAssign({...assign, targetId:Number(e.target.value)})}>
              <option value={0}>–</option>
              {users.map(u=>(<option key={u.id} value={u.id}>{u.username}</option>))}
            </select>
          ) : (
            <select className="block border rounded px-2 py-1" value={assign.targetId} onChange={(e)=>setAssign({...assign, targetId:Number(e.target.value)})}>
              <option value={0}>–</option>
              {groups.map(g=>(<option key={g.id} value={g.id}>{g.name}</option>))}
            </select>
          )}
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 border rounded" onClick={async ()=>{
            const res = await fetch('/api/admin/roles/assign', { method:'POST', headers:{ 'Content-Type':'application/json', ...csrfHeader }, body: JSON.stringify({ ...assign, action:'add' }) });
            const data = await res.json();
            if (!res.ok) alert(data?.error || 'Fehler');
          }}>Zuweisen</button>
          <button className="px-3 py-2 border rounded" onClick={async ()=>{
            const res = await fetch('/api/admin/roles/assign', { method:'POST', headers:{ 'Content-Type':'application/json', ...csrfHeader }, body: JSON.stringify({ ...assign, action:'remove' }) });
            const data = await res.json();
            if (!res.ok) alert(data?.error || 'Fehler');
          }}>Entziehen</button>
        </div>
      </div>
    </div>
  );
}


