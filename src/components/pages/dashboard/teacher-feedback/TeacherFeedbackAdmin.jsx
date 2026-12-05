"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ChevronDown, ChevronRight, Loader2, MessageSquare, Users } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import StarRating from "../class-performance/StarRating";
import EntityAvatar from "../class-performance/StudentAvatar";
import { Averages, Distribution, periodLabel } from "../class-performance/FeedbackCharts";

const errMsg = (e, d) => (e instanceof ApiError ? e.message : d);
const fmtDate = (d) => new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

function Overview({ onOpen }) {
  const [state, setState] = useState({ loading: true, teachers: [], error: "" });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    api.getSchoolFeedbackOverview()
      .then((r) => !cancelled && setState({ loading: false, teachers: r.data.teachers, error: "" }))
      .catch((e) => !cancelled && setState({ loading: false, teachers: [], error: errMsg(e, "Failed to load feedback.") }));
    return () => { cancelled = true; };
  }, [tick]);

  if (state.loading) return <div className="dashboard-card flex items-center justify-center gap-2 py-20 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>;
  if (state.error) return (
    <div className="dashboard-card py-14 px-6 text-center">
      <AlertCircle className="mx-auto h-7 w-7 text-rose-500 mb-2" />
      <p className="text-sm font-semibold text-foreground">{state.error}</p>
      <button type="button" onClick={() => { setState((s) => ({ ...s, loading: true })); setTick((t) => t + 1); }}
        className="mt-4 h-9 px-5 rounded-full bg-primary text-white text-xs font-bold cursor-pointer">Try again</button>
    </div>
  );
  if (state.teachers.length === 0) return (
    <div className="dashboard-card py-14 px-6 text-center">
      <Users className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600 mb-2" />
      <p className="text-sm font-semibold text-foreground">No teachers found</p>
    </div>
  );

  return (
    <div className="dashboard-card overflow-hidden">
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {state.teachers.map((t) => (
          <li key={t.id}>
            <button type="button" onClick={() => onOpen(t)}
              className="w-full flex items-center gap-3 px-3 sm:px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer">
              <EntityAvatar name={t.name} className="h-10 w-10" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-foreground truncate">{t.name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.total === 0 ? "No feedback yet" : `${t.total} response${t.total === 1 ? "" : "s"} · last ${fmtDate(t.lastAt)}`}
                </p>
              </div>
              {t.averages.overall != null && (
                <div className="shrink-0 text-right">
                  <p className="text-base font-extrabold text-foreground tabular-nums leading-none">{t.averages.overall}</p>
                  <StarRating value={t.averages.overall} size={12} />
                </div>
              )}
              <ChevronRight size={16} className="text-slate-400 shrink-0" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Detail({ teacher, onBack }) {
  const [period, setPeriod] = useState("");
  const [state, setState] = useState({ loading: true, data: null, feedback: [], page: 1, hasMore: false, more: false, error: "" });

  const fetchPage = useCallback(
    (page) => api.getSchoolTeacherFeedback(teacher.id, { page, limit: 30, period: period || undefined }).then((r) => r.data),
    [teacher.id, period],
  );

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState((s) => ({ ...s, loading: true, error: "" }));
    fetchPage(1)
      .then((d) => !cancelled && setState({ loading: false, data: d, feedback: d.feedback, page: 1, hasMore: d.hasMore, more: false, error: "" }))
      .catch((e) => !cancelled && setState((s) => ({ ...s, loading: false, error: errMsg(e, "Failed to load feedback.") })));
    return () => { cancelled = true; };
  }, [fetchPage]);

  const more = async () => {
    setState((s) => ({ ...s, more: true }));
    try {
      const d = await fetchPage(state.page + 1);
      setState((s) => ({ ...s, feedback: [...s.feedback, ...d.feedback], page: d.page, hasMore: d.hasMore, more: false }));
    } catch (e) {
      setState((s) => ({ ...s, more: false, error: errMsg(e, "Failed to load more.") }));
    }
  };

  const d = state.data;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={onBack} aria-label="Back to all teachers"
          className="h-9 w-9 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary cursor-pointer">
          <ArrowLeft size={16} />
        </button>
        <h2 className="text-lg font-bold text-foreground flex-1 min-w-0 truncate">{teacher.name}</h2>
        {d?.periods?.length > 0 && (
          <div className="relative">
            <select value={period} onChange={(e) => setPeriod(e.target.value)} aria-label="Filter by month"
              className="h-9 appearance-none rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-4 pr-9 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer">
              <option value="">All months</option>
              {d.periods.map((p) => <option key={p} value={p}>{periodLabel(p)}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        )}
      </div>

      {state.loading ? (
        <div className="dashboard-card flex items-center justify-center gap-2 py-20 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
      ) : state.error && !d ? (
        <div className="dashboard-card py-12 px-6 text-center text-sm font-semibold text-foreground">{state.error}</div>
      ) : d.total === 0 ? (
        <div className="dashboard-card py-14 px-6 text-center">
          <MessageSquare className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600 mb-2" />
          <p className="text-sm font-semibold text-foreground">No feedback {period ? "for this month" : "yet"}</p>
        </div>
      ) : (
        <>
          <Averages data={d} />
          <Distribution distribution={d.distribution} total={d.total} />

          <div className="dashboard-card overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <p className="text-sm font-bold text-foreground">All feedback</p>
              <p className="text-[11px] text-slate-400">Visible to you only. Teachers see anonymous results.</p>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {state.feedback.map((f) => (
                <li key={f.id} className="px-3 sm:px-4 py-3 flex items-start gap-3">
                  <EntityAvatar name={f.studentName} className="h-9 w-9" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <p className="text-sm font-bold text-foreground">{f.studentName}</p>
                      <span className="text-[10px] font-mono text-slate-400">#{f.rollNumber || "—"}</span>
                      {f.sectionLabel && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">Class {f.sectionLabel}</span>}
                      <span className="text-[11px] text-slate-400">{periodLabel(f.period)} · {fmtDate(f.updatedAt)}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                      <StarRating value={f.overall} size={14} />
                      {[["clarity", "Clarity"], ["engagement", "Engaging"], ["support", "Support"]].map(([k, l]) => f[k] ? (
                        <span key={k} className="text-[11px] text-slate-500 dark:text-slate-400">{l} <b className="text-foreground">{f[k]}/5</b></span>
                      ) : null)}
                    </div>
                    {f.comment && <p className="text-sm text-foreground mt-1.5 whitespace-pre-wrap break-words">{f.comment}</p>}
                  </div>
                </li>
              ))}
            </ul>
            {state.hasMore && (
              <div className="p-3 border-t border-slate-100 dark:border-slate-800 text-center">
                <button type="button" onClick={more} disabled={state.more}
                  className="h-9 px-5 rounded-full text-xs font-bold text-primary bg-primary/10 hover:bg-primary/15 disabled:opacity-60 cursor-pointer">
                  {state.more ? "Loading…" : "Show more"}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function TeacherFeedbackAdmin() {
  const [selected, setSelected] = useState(null);
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
      className="max-w-[1100px] mx-auto space-y-4 pb-16">
      {!selected && (
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground tracking-tight">Teacher Feedback</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">What students say about their teachers. You can see who wrote each response.</p>
        </div>
      )}
      {selected ? <Detail teacher={selected} onBack={() => setSelected(null)} /> : <Overview onOpen={setSelected} />}
    </motion.div>
  );
}
