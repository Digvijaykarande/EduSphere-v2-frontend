"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const MAX_GRADE_LENGTH = 20;
// Quick-pick section names. Anything else is added with "+ More".
const QUICK_SECTIONS = ["A", "B", "C", "D"];
const NEW = "__new__";

const stripSection = (s) => String(s || "").replace(/^section\s+/i, "").trim();
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/** Section names already used by `grade` (case-insensitive, without the "Section " prefix). */
export function takenSections(existingSections, grade) {
  return new Set(
    existingSections
      .filter((s) => s.gradeClass?.toLowerCase() === String(grade).toLowerCase())
      .map((s) => stripSection(s.section).toLowerCase())
  );
}

/**
 * Class + section pickers, driven only by what exists in the database.
 *
 *  mode="create": choose an existing class or type a new one; sections A-D are
 *                 offered (used ones disabled) and "+ More" adds E, F… or a
 *                 custom name such as "Morning".
 *  mode="pick":   only existing classes / sections can be chosen.
 */
export default function GradeSectionFields({
  grade,
  section,
  onGradeChange,
  onSectionChange,
  existingSections = [],
  mode = "create",
}) {
  const [addingGrade, setAddingGrade] = useState(false);
  const [addingSection, setAddingSection] = useState(false);
  const [gradeDraft, setGradeDraft] = useState("");
  const [sectionDraft, setSectionDraft] = useState("");
  const [error, setError] = useState("");

  const classNames = useMemo(
    () => [...new Set(existingSections.map((s) => s.gradeClass).filter(Boolean))].sort(natural),
    [existingSections]
  );
  const noClassesYet = classNames.length === 0;
  const typingClass = mode === "create" && (noClassesYet || addingGrade);

  const taken = useMemo(() => takenSections(existingSections, grade), [existingSections, grade]);

  // Sections shown as chips.
  const sectionChips = useMemo(() => {
    if (mode === "pick") {
      return existingSections
        .filter((s) => s.gradeClass?.toLowerCase() === String(grade).toLowerCase())
        .map((s) => stripSection(s.section))
        .sort(natural);
    }
    const extras = [...taken].map((t) => t.toUpperCase()).filter((t) => !QUICK_SECTIONS.includes(t));
    const mine = section && !QUICK_SECTIONS.includes(section) && !extras.includes(section) ? [section] : [];
    return [...QUICK_SECTIONS, ...extras.sort(natural), ...mine];
  }, [mode, existingSections, grade, taken, section]);

  const pickGrade = (g) => {
    onGradeChange(g);
    onSectionChange("");
  };

  const commitSection = () => {
    const raw = sectionDraft.trim().replace(/\s+/g, " ");
    if (!raw) return;
    if (raw.length > 12) return setError("Keep the section name under 12 characters.");
    const name = /^[a-z]$/i.test(raw) ? raw.toUpperCase() : raw;
    if (taken.has(name.toLowerCase())) return setError("That section already exists for this class.");
    onSectionChange(name);
    setSectionDraft("");
    setAddingSection(false);
    setError("");
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="gsf-grade">{mode === "pick" ? "Class" : "Class name"}</Label>
        {typingClass ? (
          <div className="flex gap-2">
            <Input
              id="gsf-grade"
              value={grade || gradeDraft}
              onChange={(e) => {
                setGradeDraft(e.target.value);
                onGradeChange(e.target.value.trim().replace(/\s+/g, " "));
                onSectionChange("");
                setError("");
              }}
              maxLength={MAX_GRADE_LENGTH}
              placeholder="e.g. Class 10, MCA-1, B.Sc Sem 2"
              autoFocus={addingGrade}
            />
            {!noClassesYet ? (
              <Button type="button" variant="outline" onClick={() => { setAddingGrade(false); pickGrade(""); setGradeDraft(""); }}>
                Existing
              </Button>
            ) : null}
          </div>
        ) : (
          <Select
            value={grade || undefined}
            onValueChange={(v) => {
              if (v === NEW) {
                setAddingGrade(true);
                pickGrade("");
              } else {
                pickGrade(v);
              }
            }}
            disabled={noClassesYet}
          >
            <SelectTrigger id="gsf-grade" className="w-full h-9">
              <SelectValue placeholder={noClassesYet ? "No classes created yet" : "Select class"} />
            </SelectTrigger>
            <SelectContent>
              {classNames.map((g) => (
                <SelectItem key={g} value={g}>{g}</SelectItem>
              ))}
              {mode === "create" ? <SelectItem value={NEW}>+ New class…</SelectItem> : null}
            </SelectContent>
          </Select>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>Section</Label>
        {!grade ? (
          <p className="text-xs text-slate-400">{mode === "pick" ? "Pick a class first." : "Enter or pick a class first."}</p>
        ) : sectionChips.length === 0 && mode === "pick" ? (
          <p className="text-xs text-slate-400">This class has no sections.</p>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {sectionChips.map((s) => {
              const used = mode === "create" && taken.has(s.toLowerCase());
              const on = section === s;
              return (
                <button
                  key={s}
                  type="button"
                  disabled={used}
                  onClick={() => onSectionChange(s)}
                  title={used ? "This section already exists" : `Section ${s}`}
                  className={`min-w-10 rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors ${
                    on
                      ? "border-primary bg-primary text-white"
                      : used
                      ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-300 line-through dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-600"
                      : "border-slate-200 text-slate-700 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
                  }`}
                >
                  {s}
                </button>
              );
            })}
            {mode === "create" && !addingSection ? (
              <button
                type="button"
                onClick={() => setAddingSection(true)}
                className="inline-flex items-center gap-1 rounded-xl border border-dashed border-primary/40 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/5"
              >
                <Plus size={13} /> More
              </button>
            ) : null}
          </div>
        )}
        {mode === "create" && addingSection ? (
          <div className="flex gap-2 pt-1">
            <Input
              autoFocus
              value={sectionDraft}
              maxLength={12}
              onChange={(e) => { setSectionDraft(e.target.value); setError(""); }}
              onKeyDown={(e) => {
                if (e.key === "Enter") { e.preventDefault(); commitSection(); }
                if (e.key === "Escape") { setAddingSection(false); setSectionDraft(""); }
              }}
              placeholder="e.g. E, F or Morning"
              aria-label="New section name"
            />
            <Button type="button" onClick={commitSection} disabled={!sectionDraft.trim()}>Add</Button>
          </div>
        ) : null}
      </div>

      {error ? <p role="alert" className="text-[11px] font-semibold text-rose-500">{error}</p> : null}
    </div>
  );
}
