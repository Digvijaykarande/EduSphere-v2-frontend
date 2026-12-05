"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Inbox, Loader2, X } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { formatPoints, pointsChipClass } from "./performance.utils";

const errMsg = (e, d) => (e instanceof ApiError ? e.message : d);
const FILTERS = [["PENDING", "Pending"], ["APPROVED", "Approved"], ["REJECTED", "Declined"]];
const when = (d) => new Date(d).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const inputCls =
  "h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";

function RequestRow({ r, onApprove, onReject }) {
  const [mode, setMode] = useState(null); // null | "approve" | "decline"
  const [points, setPoints] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (fn, payload) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await fn(r, payload);
    } catch (e) {
      setError(errMsg(e, "Something went wrong. Please try again."));
      setBusy(false);
    }
  };

  const approve = () => {
    if (r.needsPoints) {
      const n = Number(points);
      if (!points || Number.isNaN(n) || n <= 0) return setError("Enter the points to award (greater than 0).");
    }
    run(onApprove, { ...(r.needsPoints ? { points: Number(points) } : {}), note: note.trim() });
  };

  return (
    <li className="px-3 sm:px-4 py-3 space-y-2">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold text-foreground">{r.studentName}</p>
            <span className="text-[10px] font-mono text-slate-400">#{r.rollNumber || "—"}</span>
            {r.sectionLabel && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{r.sectionLabel}</span>}
          </div>
          <p className="text-xs text-foreground mt-1 flex items-center gap-2 flex-wrap">
            <span className="font-semibold">{r.label}</span>
            {r.points != null
              ? <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md tabular-nums ${pointsChipClass(r.points)}`}>{formatPoints(r.points)}</span>
              : <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">You set the points</span>}
          </p>
          {r.note && <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">“{r.note}”</p>}
          <p className="text-[11px] text-slate-400 mt-1">
            {r.status === "PENDING" ? `Requested ${when(r.createdAt)}` : `${r.status === "APPROVED" ? "Approved" : "Declined"} ${when(r.resolvedAt)}`}
            {r.status === "APPROVED" && r.awardedPoints != null ? ` · ${formatPoints(r.awardedPoints)} pts` : ""}
            {r.teacherNote ? ` · “${r.teacherNote}”` : ""}
          </p>
        </div>
        {r.status === "PENDING" && mode === null && (
          <div className="shrink-0 flex items-center gap-1.5">
            <button type="button" onClick={() => setMode("decline")}
              className="h-8 px-3 rounded-full border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-600 inline-flex items-center gap-1 cursor-pointer">
              <X size={12} /> Decline
            </button>
            <button type="button" onClick={() => (r.needsPoints ? setMode("approve") : run(onApprove, { note: "" }))} disabled={busy}
              className="h-8 px-3 rounded-full bg-primary text-white text-[11px] font-bold hover:opacity-90 disabled:opacity-60 inline-flex items-center gap-1 cursor-pointer">
              <Check size={12} /> Approve
            </button>
          </div>
        )}
      </div>

      {mode && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3 flex flex-col sm:flex-row gap-2 sm:items-center">
          {mode === "approve" && (
            <input type="number" inputMode="decimal" step="any" min="0" value={points} autoFocus aria-label="Points to award"
              onChange={(e) => { setPoints(e.target.value); setError(""); }} placeholder="Points" className={`${inputCls} sm:w-28 font-bold tabular-nums`} />
          )}
          <input value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} aria-label="Reply to student (optional)"
            placeholder={mode === "decline" ? "Reason (optional)" : "Message (optional)"} className={`${inputCls} flex-1`} />
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={() => { setMode(null); setError(""); }} disabled={busy}
              className="h-9 px-4 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">Back</button>
            <button type="button" disabled={busy}
              onClick={() => (mode === "approve" ? approve() : run(onReject, { note: note.trim() }))}
              className={`h-9 px-4 rounded-full text-white text-xs font-bold disabled:opacity-60 cursor-pointer ${mode === "decline" ? "bg-rose-600" : "bg-primary"}`}>
              {busy ? "Saving…" : mode === "decline" ? "Confirm decline" : "Confirm approve"}
            </button>
          </div>
        </div>
      )}
      {error && <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">{error}</p>}
    </li>
  );
}

/**
 * Student requests for missed points. `onChanged` runs after an approval so the
 * Score / Leaderboard / History data refreshes; `onPendingChange` keeps the tab badge in step.
 */
export default function TeacherRequestsPanel({ onChanged, onPendingChange, onNotify }) {
  const [status, setStatus] = useState("PENDING");
  const [state, setState] = useState({ items: [], page: 1, hasMore: false, total: 0, loading: true, more: false, error: "" });
  const [tick, setTick] = useState(0);
  const pendingCb = useRef(onPendingChange);
  useEffect(() => { pendingCb.current = onPendingChange; });

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState((s) => ({ ...s, loading: true, error: "" }));
    api.getTeacherPerformanceRequests({ status, page: 1, limit: 20 })
      .then((r) => {
        if (cancelled) return;
        const d = r.data;
        setState({ items: d.requests, page: 1, hasMore: d.hasMore, total: d.total, loading: false, more: false, error: "" });
        pendingCb.current?.(d.pending);
      })
      .catch((e) => !cancelled && setState((s) => ({ ...s, loading: false, error: errMsg(e, "Failed to load requests.") })));
    return () => { cancelled = true; };
  }, [status, tick]);

  const loadMore = async () => {
    setState((s) => ({ ...s, more: true }));
    try {
      const r = await api.getTeacherPerformanceRequests({ status, page: state.page + 1, limit: 20 });
      setState((s) => ({ ...s, items: [...s.items, ...r.data.requests], page: r.data.page, hasMore: r.data.hasMore, more: false }));
    } catch (e) {
      setState((s) => ({ ...s, more: false, error: errMsg(e, "Failed to load more.") }));
    }
  };

  const drop = useCallback((id) => {
    setState((s) => ({ ...s, items: s.items.filter((x) => x.id !== id), total: Math.max(0, s.total - 1) }));
  }, []);

  const approve = async (r, payload) => {
    await api.approvePerformanceRequest(r.id, payload);
    drop(r.id);
    setTick((t) => t + 1);
    onChanged?.();
    onNotify?.(`Approved: ${r.label} → ${r.studentName}`);
  };
  const reject = async (r, payload) => {
    await api.rejectPerformanceRequest(r.id, payload);
    drop(r.id);
    setTick((t) => t + 1);
    onNotify?.(`Declined: ${r.label} (${r.studentName})`);
  };

  return (
    <div className="dashboard-card overflow-hidden">
      <div className="p-2.5 sm:p-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <div role="group" aria-label="Request status" className="flex p-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
          {FILTERS.map(([v, l]) => (
            <button key={v} type="button" aria-pressed={status === v} onClick={() => setStatus(v)}
              className={`h-8 px-4 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                status === v ? "bg-white dark:bg-slate-700 text-primary shadow-sm" : "text-slate-500 dark:text-slate-400"
              }`}>
              {l}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-slate-400 tabular-nums">{state.total} request{state.total === 1 ? "" : "s"}</p>
      </div>

      {state.loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading requests…</div>
      ) : state.error && state.items.length === 0 ? (
        <p className="py-12 px-6 text-center text-sm font-semibold text-foreground">{state.error}</p>
      ) : state.items.length === 0 ? (
        <div className="py-14 px-6 text-center">
          <Inbox className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600 mb-2" />
          <p className="text-sm font-semibold text-foreground">{status === "PENDING" ? "No pending requests" : "Nothing here yet"}</p>
          {status === "PENDING" && <p className="text-xs text-slate-500 mt-1">When a student says you missed their points, it shows up here.</p>}
        </div>
      ) : (
        <>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {state.items.map((r) => <RequestRow key={r.id} r={r} onApprove={approve} onReject={reject} />)}
          </ul>
          {state.hasMore && (
            <div className="p-3 border-t border-slate-100 dark:border-slate-800 text-center">
              <button type="button" onClick={loadMore} disabled={state.more}
                className="h-9 px-5 rounded-full text-xs font-bold text-primary bg-primary/10 hover:bg-primary/15 disabled:opacity-60 cursor-pointer">
                {state.more ? "Loading…" : "Show more"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
