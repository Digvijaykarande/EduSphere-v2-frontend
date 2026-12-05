"use client";

import { useMemo, useState } from "react";

// Default classes offered in every school. Anything else (MCA-1, LKG, ...) is
// added with "+ Add new class" and is remembered through the sections you create.
export const DEFAULT_GRADES = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);
export const SECTION_LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
export const MAX_GRADE_LENGTH = 20; // fee records cap the class name at 20 characters

const NEW = "__new__";
const stripSection = (s) => String(s || "").replace(/^section\s+/i, "").trim();
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

const selectCls =
  "w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50 cursor-pointer";
const labelCls = "block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1";

/** Letters already used by `grade` in `existingSections` (case-insensitive). */
export function takenLetters(existingSections, grade) {
  return new Set(
    existingSections
      .filter((s) => s.gradeClass?.toLowerCase() === String(grade).toLowerCase())
      .map((s) => stripSection(s.section).toLowerCase())
  );
}

export function nextFreeLetter(existingSections, grade) {
  const taken = takenLetters(existingSections, grade);
  return SECTION_LETTERS.find((l) => !taken.has(l.toLowerCase())) || "";
}

/**
 * Class + section pickers. Controlled by the parent:
 *   grade   - "" or e.g. "Class 10" / "MCA-1"
 *   section - "" or the section name without the "Section " prefix ("A", "B", "Lab")
 * Both lists include what already exists, plus a way to add a brand-new class
 * or section name.
 */
export default function GradeSectionFields({ grade, section, onGradeChange, onSectionChange, existingSections = [] }) {
  const [customGrades, setCustomGrades] = useState([]);
  const [customSections, setCustomSections] = useState([]);
  const [addingGrade, setAddingGrade] = useState(false);
  const [addingSection, setAddingSection] = useState(false);
  const [draft, setDraft] = useState("");
  const [draftError, setDraftError] = useState("");

  const gradeOptions = useMemo(() => {
    const all = new Set([...DEFAULT_GRADES, ...existingSections.map((s) => s.gradeClass).filter(Boolean), ...customGrades]);
    if (grade) all.add(grade);
    return [...all].sort(natural);
  }, [existingSections, customGrades, grade]);

  const taken = useMemo(() => takenLetters(existingSections, grade), [existingSections, grade]);
  const sectionOptions = useMemo(() => {
    const extra = new Set([...customSections, ...(section ? [section] : [])].filter((x) => !SECTION_LETTERS.includes(x)));
    return [...SECTION_LETTERS, ...[...extra].sort(natural)];
  }, [customSections, section]);

  const pickGrade = (g) => {
    onGradeChange(g);
    onSectionChange(g ? nextFreeLetter(existingSections, g) : "");
  };

  const commit = (kind) => {
    const v = draft.trim().replace(/\s+/g, " ");
    if (!v) return setDraftError("Enter a name.");
    if (kind === "grade") {
      if (v.length > MAX_GRADE_LENGTH) return setDraftError(`Keep it under ${MAX_GRADE_LENGTH} characters.`);
      const existing = gradeOptions.find((g) => g.toLowerCase() === v.toLowerCase());
      const name = existing || v;
      if (!existing) setCustomGrades((c) => [...c, name]);
      pickGrade(name);
      setAddingGrade(false);
    } else {
      if (v.length > 12) return setDraftError("Keep it under 12 characters.");
      const name = /^[a-z]$/i.test(v) ? v.toUpperCase() : v;
      if (taken.has(name.toLowerCase())) return setDraftError("That section already exists for this class.");
      if (!sectionOptions.includes(name)) setCustomSections((c) => [...c, name]);
      onSectionChange(name);
      setAddingSection(false);
    }
    setDraft("");
    setDraftError("");
  };

  const draftInput = (kind, placeholder) => (
    <div className="mt-1.5">
      <div className="flex gap-1.5">
        <input
          autoFocus
          value={draft}
          maxLength={kind === "grade" ? MAX_GRADE_LENGTH : 12}
          onChange={(e) => { setDraft(e.target.value); setDraftError(""); }}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); commit(kind); }
            if (e.key === "Escape") { kind === "grade" ? setAddingGrade(false) : setAddingSection(false); setDraft(""); setDraftError(""); }
          }}
          placeholder={placeholder}
          aria-label={placeholder}
          className="flex-1 min-w-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <button type="button" onClick={() => commit(kind)}
          className="px-3 rounded-xl bg-primary text-white text-xs font-bold hover:opacity-90 cursor-pointer">Add</button>
      </div>
      {draftError && <p role="alert" className="mt-1 text-[11px] font-semibold text-rose-500">{draftError}</p>}
    </div>
  );

  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label htmlFor="gsf-grade" className={labelCls}>Class grade</label>
        <select
          id="gsf-grade"
          value={addingGrade ? NEW : grade}
          onChange={(e) => {
            if (e.target.value === NEW) { setAddingGrade(true); setDraft(""); setDraftError(""); }
            else { setAddingGrade(false); pickGrade(e.target.value); }
          }}
          className={selectCls}
        >
          <option value="">Select class</option>
          {gradeOptions.map((g) => <option key={g} value={g}>{g}</option>)}
          <option value={NEW}>+ Add new class…</option>
        </select>
        {addingGrade && draftInput("grade", "e.g. MCA-1")}
      </div>

      <div>
        <label htmlFor="gsf-section" className={labelCls}>Section</label>
        <select
          id="gsf-section"
          value={addingSection ? NEW : section}
          disabled={!grade}
          onChange={(e) => {
            if (e.target.value === NEW) { setAddingSection(true); setDraft(""); setDraftError(""); }
            else { setAddingSection(false); onSectionChange(e.target.value); }
          }}
          className={selectCls}
        >
          <option value="">{grade ? "Select section" : "Pick a class first"}</option>
          {sectionOptions.map((s) => {
            const used = taken.has(s.toLowerCase());
            return <option key={s} value={s} disabled={used}>Section {s}{used ? " (exists)" : ""}</option>;
          })}
          <option value={NEW}>+ Custom section…</option>
        </select>
        {addingSection && draftInput("section", "e.g. Morning")}
      </div>
    </div>
  );
}
