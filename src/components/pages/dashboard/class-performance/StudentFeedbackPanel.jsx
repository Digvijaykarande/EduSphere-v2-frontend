"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, EyeOff, Loader2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import StarRating from "./StarRating";

const errMsg = (e, d) => (e instanceof ApiError ? e.message : d);
const ASPECTS = [
  ["clarity", "Explains clearly"],
  ["engagement", "Keeps class engaging"],
  ["support", "Supportive & approachable"],
];

function TeacherCard({ teacher, period, onSaved }) {
  const mine = teacher.mine;
  const [overall, setOverall] = useState(mine?.overall ?? null);
  const [aspects, setAspects] = useState({ clarity: mine?.clarity ?? null, engagement: mine?.engagement ?? null, support: mine?.support ?? null });
  const [comment, setComment] = useState(mine?.comment ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!overall) return setError("Give an overall rating from 1 to 5 stars.");
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      await api.submitTeacherFeedback({
        teacherId: teacher.id,
        overall,
        ...Object.fromEntries(Object.entries(aspects).filter(([, v]) => v)),
        comment: comment.trim(),
      });
      setSaved(true);
      onSaved?.();
    } catch (err) {
      setError(errMsg(err, "Couldn't submit your feedback. Please try again."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="dashboard-card p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-foreground truncate">{teacher.name}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{teacher.subjects.join(", ") || "Teacher"}</p>
        </div>
        {(mine || saved) && (
          <span className="shrink-0 text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            Submitted for {period}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-foreground">Overall</span>
        <StarRating value={overall} onChange={(v) => { setOverall(v); setError(""); }} label={`Overall rating for ${teacher.name}`} size={24} />
      </div>

      <div className="space-y-2.5">
        {ASPECTS.map(([key, label]) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-600 dark:text-slate-300">{label}</span>
            <StarRating value={aspects[key]} onChange={(v) => setAspects((a) => ({ ...a, [key]: v }))} label={`${label} for ${teacher.name}`} size={18} />
          </div>
        ))}
      </div>

      <div>
        <label htmlFor={`fb-${teacher.id}`} className="block text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">Comment (optional)</label>
        <textarea id={`fb-${teacher.id}`} rows={3} value={comment} maxLength={500} onChange={(e) => setComment(e.target.value)}
          placeholder="What works well? What could be better?"
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none" />
        <p className="mt-1 text-[11px] text-slate-400 text-right tabular-nums">{comment.length}/500</p>
      </div>

      {error && <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-start gap-1.5"><AlertCircle size={14} className="shrink-0 mt-px" />{error}</p>}
      {saved && !error && <p role="status" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5"><CheckCircle2 size={14} /> Thanks, your feedback was saved.</p>}

      <div className="flex justify-end">
        <button type="submit" disabled={busy}
          className="h-10 px-6 rounded-full bg-primary text-white text-xs font-bold hover:opacity-90 disabled:opacity-60 disabled:pointer-events-none cursor-pointer">
          {busy ? "Saving…" : mine || saved ? "Update feedback" : "Submit feedback"}
        </button>
      </div>
    </form>
  );
}

export default function StudentFeedbackPanel() {
  const [state, setState] = useState({ loading: true, teachers: [], period: "", error: "" });

  useEffect(() => {
    let cancelled = false;
    api.getFeedbackOptions()
      .then((r) => !cancelled && setState({ loading: false, teachers: r.data.teachers, period: r.data.period, error: "" }))
      .catch((e) => !cancelled && setState({ loading: false, teachers: [], period: "", error: errMsg(e, "Failed to load your teachers.") }));
    return () => { cancelled = true; };
  }, []);

  const periodLabel = state.period
    ? new Date(Number(state.period.slice(0, 4)), Number(state.period.slice(5)) - 1, 1).toLocaleDateString(undefined, { month: "long", year: "numeric" })
    : "";

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 flex items-start gap-3">
        <EyeOff size={16} className="text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          Be honest and respectful. <b>Your teacher will never see your name</b>, only anonymous results once enough students have responded.
          Your <b>principal can see who wrote the feedback</b>. You can update it any time this month.
        </p>
      </div>

      {state.loading ? (
        <div className="dashboard-card flex items-center justify-center gap-2 py-16 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : state.error ? (
        <div className="dashboard-card py-12 px-6 text-center text-sm font-semibold text-foreground">{state.error}</div>
      ) : state.teachers.length === 0 ? (
        <div className="dashboard-card py-12 px-6 text-center text-sm font-semibold text-foreground">No teachers are assigned to your class yet.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {state.teachers.map((t) => <TeacherCard key={t.id} teacher={t} period={periodLabel} />)}
        </div>
      )}
    </div>
  );
}
