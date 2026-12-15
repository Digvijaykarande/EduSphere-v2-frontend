"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Edit3, Layers, Loader2, Plus, Shapes, Trash2, Users } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import WingModal from "./WingModal";

/** One class with its sections as small chips. */
function ClassRow({ cls }) {
  return (
    <div className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{cls.gradeClass}</p>
        <span className="text-[11px] font-mono text-slate-400 shrink-0">{cls.students} students</span>
      </div>
      {cls.sections.length === 0 ? (
        <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">No sections yet — add one with “New class section”.</p>
      ) : (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {cls.sections.map((s) => (
            <span
              key={s._id}
              title={s.classTeacher ? `Class teacher: ${s.classTeacher.name}` : "No class teacher"}
              className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {String(s.section).replace(/^section\s+/i, "")}
              <span className="font-mono text-slate-400">{s.students}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function WingCard({ wing, open, onToggle, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="flex items-center gap-2 px-3.5 py-3">
        <button type="button" onClick={onToggle} className="flex flex-1 min-w-0 items-center gap-3 text-left">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Shapes size={17} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold text-slate-800 dark:text-slate-100">{wing.name}</span>
            <span className="block text-[11px] text-slate-400">
              {wing.classes.length} class{wing.classes.length === 1 ? "" : "es"} · {wing.sectionsCount} section{wing.sectionsCount === 1 ? "" : "s"} · {wing.studentsCount} students
            </span>
          </span>
          <ChevronRight size={16} className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-90" : ""}`} />
        </button>
        <button type="button" onClick={onEdit} aria-label="Edit wing" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-primary dark:hover:bg-slate-800">
          <Edit3 size={15} />
        </button>
        <button type="button" onClick={onDelete} aria-label="Delete wing" className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10">
          <Trash2 size={15} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden">
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 p-3">
              {wing.classes.length === 0 ? (
                <p className="py-2 text-center text-xs text-slate-400">No classes in this wing yet. Use “Edit” to add some.</p>
              ) : (
                wing.classes.map((c) => <ClassRow key={c.gradeClass} cls={c} />)
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Academic structure: Wing (optional group) -> Class -> Section.
 * Everything shown comes from the database; an empty school shows a short guide.
 */
export default function AcademicStructure({ refreshKey, onNewClass }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [openIds, setOpenIds] = useState({});
  const [modal, setModal] = useState(null); // { wing? }
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await api.getAcademicStructure();
      setData(res.data);
      setError("");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load the academic structure.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const allClasses = useMemo(
    () => (data ? [...data.wings.flatMap((w) => w.classes), ...data.ungrouped].map((c) => c.gradeClass) : []),
    [data]
  );

  const isOpen = (id) => openIds[id] !== false; // open by default

  return (
    <div className="report-card p-5 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-display font-semibold text-foreground">Academic structure</h3>
          <p className="text-xs text-slate-400 mt-0.5">Wings → Classes → Sections</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => setModal({})}>
          <Plus size={14} /> Wing
        </Button>
      </div>

      {error ? <p className="text-xs text-rose-500">{error}</p> : null}

      {!data && !error ? (
        <div className="flex justify-center py-10"><Loader2 className="animate-spin text-primary" /></div>
      ) : null}

      {data ? (
        <>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Classes", data.totals.classes, Layers],
              ["Sections", data.totals.sections, Shapes],
              ["Students", data.totals.students, Users],
            ].map(([label, value, Icon]) => (
              <div key={label} className="rounded-xl bg-slate-50 dark:bg-slate-800/50 px-3 py-2.5 text-center">
                <Icon size={14} className="mx-auto text-slate-400" />
                <p className="mt-1 text-lg font-mono font-semibold text-foreground leading-none">{value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          {data.totals.classes === 0 && data.wings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 p-5 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Start building your structure</p>
              <ol className="mx-auto max-w-[240px] space-y-1.5 text-left text-xs text-slate-500">
                <li><b className="text-primary">1.</b> Create a class &amp; section (e.g. Class 10 – A, or MCA-1 – A).</li>
                <li><b className="text-primary">2.</b> Optionally group classes into wings.</li>
                <li><b className="text-primary">3.</b> Allocate teachers, then build the timetable.</li>
              </ol>
              <Button size="sm" onClick={onNewClass}>
                <Plus size={14} /> Create first class
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {data.wings.map((w) => (
                <WingCard
                  key={w._id}
                  wing={w}
                  open={isOpen(w._id)}
                  onToggle={() => setOpenIds((o) => ({ ...o, [w._id]: !isOpen(w._id) }))}
                  onEdit={() => setModal({ wing: w })}
                  onDelete={() => setToDelete(w)}
                />
              ))}

              {data.ungrouped.length > 0 && (
                <div className="space-y-2">
                  <p className="px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {data.wings.length ? "Not in a wing" : "Classes"}
                  </p>
                  {data.ungrouped.map((c) => (
                    <ClassRow key={c.gradeClass} cls={c} />
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      ) : null}

      {modal ? (
        <WingModal
          wing={modal.wing}
          availableClasses={allClasses}
          onClose={() => setModal(null)}
          onSaved={() => {
            setModal(null);
            load();
          }}
        />
      ) : null}

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={async () => {
          if (!toDelete) return;
          await api.deleteWing(toDelete.slug);
          await load();
        }}
        title="Delete this wing?"
        description={toDelete ? `“${toDelete.name}” is only a grouping — its classes and sections are not deleted.` : ""}
        confirmLabel="Delete wing"
        destructive
      />
    </div>
  );
}
