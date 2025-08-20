"use client";

// Deutsch: Innovativer Fragen-Editor mit Live-Validierung und Auto-Save
// English: Innovative question editor with live validation and auto-save

import { useEffect, useMemo, useRef, useState } from "react";

export type Question = {
  question: string;
  type: "single" | "multiple";
  options: string[];
  correct: number[];
  explanation?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
};

type Props = {
  index: number;
  value: Question;
  onChange: (next: Question) => void;
  onSave: () => Promise<void>;
  onDelete: () => Promise<void>;
  isSaving?: boolean;
};

export default function QuestionEditor({ index, value, onChange, onSave, onDelete, isSaving }: Props) {
  const [local, setLocal] = useState<Question>(value);
  const [errors, setErrors] = useState<string[]>([]);
  const [autoMsg, setAutoMsg] = useState<string>("");
  const timerRef = useRef<number | null>(null);

  // Keep local state in sync when switching selection
  useEffect(() => { setLocal(value); setErrors([]); }, [value]);

  function validate(q: Question): string[] {
    const errs: string[] = [];
    if ((q.question || "").trim().length < 3) errs.push("Frage zu kurz (≥3 Zeichen)");
    if (!Array.isArray(q.options) || q.options.length < 2) errs.push("Mindestens 2 Antwortoptionen erforderlich");
    if (!Array.isArray(q.correct) || q.correct.length === 0) errs.push("Mindestens eine korrekte Antwort angeben");
    if (q.correct.some(i => i < 0 || i >= q.options.length)) errs.push("Korrekte Indizes außerhalb des Bereichs");
    if (q.type === "single" && q.correct.length !== 1) errs.push("Bei single genau ein korrekter Index");
    return errs;
  }

  // Auto-save with debounce
  useEffect(() => {
    const errs = validate(local);
    setErrors(errs);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(async () => {
      if (errs.length === 0) {
        await onChange(local);
        await onSave();
        setAutoMsg("Automatisch gespeichert");
        setTimeout(() => setAutoMsg(""), 1500);
      }
    }, 800) as unknown as number;
    return () => { if (timerRef.current) window.clearTimeout(timerRef.current); };
  }, [local]);

  const toggleCorrect = (i: number) => {
    setLocal(prev => {
      if (prev.type === "single") return { ...prev, correct: [i] };
      const exists = prev.correct.includes(i);
      return { ...prev, correct: exists ? prev.correct.filter(x => x !== i) : [...prev.correct, i] };
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Frage #{index + 1}</h3>
        <div className="text-xs text-gray-500">{autoMsg || (isSaving ? "Speichere…" : "")}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="md:col-span-2">
          <label className="text-sm">Fragetext</label>
          <textarea className="w-full border rounded px-2 py-1" rows={3}
            value={local.question}
            onChange={(e)=>setLocal(prev=>({ ...prev, question: e.target.value }))}
          />
        </div>
        <div>
          <label className="text-sm">Typ</label>
          <select className="w-full border rounded px-2 py-1" value={local.type}
            onChange={(e)=>setLocal(prev=>({ ...prev, type: e.target.value as Question["type"], correct: e.target.value === 'single' ? (prev.correct[0] !== undefined ? [prev.correct[0]] : []) : prev.correct }))}>
            <option value="single">single</option>
            <option value="multiple">multiple</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm">Antwortoptionen</label>
        <div className="space-y-2">
          {local.options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type={local.type === 'single' ? 'radio' : 'checkbox'}
                checked={local.type === 'single' ? local.correct[0] === i : local.correct.includes(i)}
                onChange={()=>toggleCorrect(i)}
              />
              <input className="flex-1 border rounded px-2 py-1" value={opt}
                onChange={(e)=>setLocal(prev=>({ ...prev, options: prev.options.map((o,idx)=>idx===i?e.target.value:o) }))}
              />
              <button className="px-2 py-1 border rounded" onClick={()=>setLocal(prev=>({ ...prev, options: prev.options.filter((_,idx)=>idx!==i), correct: prev.correct.filter(c=>c!==i).map(c=> c>i? c-1 : c) }))}>Entfernen</button>
            </div>
          ))}
          <button className="px-2 py-1 border rounded" onClick={()=>setLocal(prev=>({ ...prev, options: [...prev.options, "Neue Option" ] }))}>Option hinzufügen</button>
        </div>
      </div>

      <div>
        <label className="text-sm">Erklärung (optional)</label>
        <textarea className="w-full border rounded px-2 py-1" rows={2}
          value={local.explanation || ""}
          onChange={(e)=>setLocal(prev=>({ ...prev, explanation: e.target.value }))}
        />
      </div>

      {errors.length > 0 && (
        <ul className="text-sm text-red-600 list-disc pl-5">
          {errors.map((er, i)=>(<li key={i}>{er}</li>))}
        </ul>
      )}

      <div className="flex gap-2">
        <button className="px-3 py-2 border rounded" onClick={async ()=>{ await onSave(); }}>Manuell speichern</button>
        <button className="px-3 py-2 border rounded" onClick={async ()=>{ await onDelete(); }}>Löschen</button>
      </div>
    </div>
  );
}


