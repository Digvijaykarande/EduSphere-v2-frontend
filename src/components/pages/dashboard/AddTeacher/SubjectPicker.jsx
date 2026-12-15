"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { SUBJECT_OPTIONS } from "./constants";

/**
 * Pick subjects from the institution's catalogue (defaults + everything already
 * used in this school) and add any "other" subject on the spot.
 */
export default function SubjectPicker({ value = [], onChange, label = "Subjects" }) {
  const [catalog, setCatalog] = useState(SUBJECT_OPTIONS);
  const [draft, setDraft] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    api
      .getSubjectCatalog()
      .then((res) => alive && setCatalog(res.data.subjects?.length ? res.data.subjects : SUBJECT_OPTIONS))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // Selected-but-custom subjects must always be visible too.
  const options = useMemo(() => {
    const seen = new Map();
    for (const s of [...catalog, ...value]) if (!seen.has(s.toLowerCase())) seen.set(s.toLowerCase(), s);
    return [...seen.values()];
  }, [catalog, value]);

  const toggle = (s) => onChange(value.includes(s) ? value.filter((x) => x !== s) : [...value, s]);

  const addCustom = () => {
    const name = draft.trim().replace(/\s+/g, " ");
    if (name.length < 2) return setError("Enter at least 2 characters.");
    if (name.length > 50) return setError("Keep the name under 50 characters.");
    const existing = options.find((o) => o.toLowerCase() === name.toLowerCase());
    const final = existing || name;
    if (!existing) setCatalog((c) => [...c, final]);
    if (!value.includes(final)) onChange([...value, final]);
    setDraft("");
    setError("");
    setAdding(false);
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium leading-none">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((subject) => {
          const active = value.includes(subject);
          return (
            <button
              key={subject}
              type="button"
              onClick={() => toggle(subject)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                active
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300"
              }`}
            >
              {subject}
            </button>
          );
        })}
        {!adding ? (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg border border-dashed border-indigo-300 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
          >
            <Plus size={13} /> Other subject
          </button>
        ) : null}
      </div>

      {adding ? (
        <div className="flex items-start gap-2">
          <div className="flex-1">
            <Input
              autoFocus
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustom();
                }
                if (e.key === "Escape") setAdding(false);
              }}
              placeholder="e.g. Robotics, Sanskrit, Accountancy"
              maxLength={50}
            />
            {error ? <p className="mt-1 text-xs text-rose-500">{error}</p> : null}
          </div>
          <Button type="button" onClick={addCustom} className="h-9">Add</Button>
          <Button type="button" variant="outline" onClick={() => { setAdding(false); setError(""); }} className="h-9 px-2.5" aria-label="Cancel">
            <X size={15} />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
