"use client";

import { useEffect, useState } from "react";
import { useCsrf } from "@/hooks/useCsrf";

type Group = { id: number; name: string; members: { id: number; username: string; role: string }[] };
type User = { id: number; username: string };

export default function GroupsManager() {
  const { csrfHeader } = useCsrf();
  const [groups, setGroups] = useState<Group[]>([]);
  const [name, setName] = useState("");
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [memberFilter, setMemberFilter] = useState("");

  async function load() {
    const res = await fetch('/api/admin/groups');
    const data = await res.json();
    setGroups(data.data || []);
    const u = await fetch('/api/admin/users');
    const du = await u.json();
    setAllUsers((du.data || []).map((x:any)=>({ id:x.id, username:x.username })));
  }
  useEffect(()=>{ load(); }, []);

  async function create() {
    await fetch('/api/admin/groups', { method:'POST', headers:{ 'Content-Type':'application/json', ...csrfHeader }, body: JSON.stringify({ name }) });
    setName("");
    load();
  }

  async function remove(id: number) {
    if (!confirm('Gruppe löschen?')) return;
    await fetch('/api/admin/groups', { method:'DELETE', headers:{ 'Content-Type':'application/json', ...csrfHeader }, body: JSON.stringify({ id }) });
    load();
  }

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <div>
          <label className="text-sm">Gruppenname</label>
          <input className="block border rounded px-2 py-1" value={name} onChange={(e)=>setName(e.target.value)} />
        </div>
        <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={create}>Anlegen</button>
      </div>
      <div className="border rounded">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-2">Gruppe</th>
              <th className="text-left p-2">Mitglieder</th>
              <th className="text-left p-2">Aktionen</th>
            </tr>
          </thead>
          <tbody>
            {groups.map(g => (
              <tr key={g.id} className="border-t">
                <td className="p-2">{g.name}</td>
                <td className="p-2">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {g.members.map(m => (
                      <span key={m.id} className="inline-flex items-center gap-1 px-2 py-1 border rounded">
                        {m.username}
                        <button className="text-red-600" title="Entfernen"
                          onClick={async ()=>{ await fetch(`/api/admin/groups/${g.id}/members`, { method:'DELETE', headers:{ 'Content-Type':'application/json', ...csrfHeader }, body: JSON.stringify({ userId: m.id }) }); load(); }}>
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <input className="border rounded px-2 py-1" placeholder="Nutzer suchen..." value={memberFilter} onChange={(e)=>setMemberFilter(e.target.value)} />
                    <div className="flex flex-wrap gap-2 max-h-24 overflow-auto border rounded p-2">
                      {allUsers.filter(u=>u.username.toLowerCase().includes(memberFilter.toLowerCase())).slice(0,10).map(u => (
                        <button key={u.id} className="px-2 py-1 border rounded"
                          onClick={async ()=>{ await fetch(`/api/admin/groups/${g.id}/members`, { method:'POST', headers:{ 'Content-Type':'application/json', ...csrfHeader }, body: JSON.stringify({ userId: u.id }) }); load(); }}>
                          + {u.username}
                        </button>
                      ))}
                    </div>
                  </div>
                </td>
                <td className="p-2"><button className="px-2 py-1 border rounded" onClick={()=>remove(g.id)}>Löschen</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


