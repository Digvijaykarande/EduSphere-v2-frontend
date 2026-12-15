"use client";
import { NativeSelect } from "@/components/ui/native-select";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Clock, Loader2, Send, X } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { formatPoints, pointsChipClass } from "./performance.utils";

const inputCls =
  "w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm text-foreground placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary";
const labelCls = "block text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1";
const errMsg = (e, d) => (e instanceof ApiError ? e.message : d);

const STATUS = {
  PENDING: { label: "Pending", cls: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" },
  APPROVED: { label: "Approved", cls: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" },
  REJECTED: { label: "Declined", cls: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" },
  CANCELLED: { label: "Cancelled", cls: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" },
};

const when = (d) => new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short" });

export default function StudentRequestsPanel() {
  const [opts, setOpts] = useState({ loading: true, teachers: [], error: "" });
  const [teacherId, setTeacherId] = useState("");
  const [pick, setPick] = useState(""); // category id | "other" | ""
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState("");

  const [list, setList] = useState({ items: [], page: 1, hasMore: false, loading: true, more: false, error: "" });
  const [tick, setTick] = useState(0);
  const [cancelError, setCancelError] = useState("");

  useEffect(() => {
    let cancelled = false;
    api.getMyPerformanceRequestOptions()
      .then((r) => {
        if (cancelled) return;
        const teachers = r?.data?.teachers || [];
        setOpts({ loading: false, teachers, error: "" });
        setTeacherId(teachers[0]?.id || "");
      })
      .catch((e) => !cancelled && setOpts({ loading: false, teachers: [], error: errMsg(e, "Failed to load your teachers.") }));
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    api.getMyPerformanceRequests({ page: 1, limit: 20 })
      .then((r) => !cancelled && setList({ items: r.data.requests, page: 1, hasMore: r.data.hasMore, loading: false, more: false, error: "" }))
      .catch((e) => !cancelled && setList((s) => ({ ...s, loading: false, error: errMsg(e, "Failed to load your requests.") })));
    return () => { cancelled = true; };
  }, [tick]);

  const loadMore = async () => {
    setList((s) => ({ ...s, more: true }));
    try {
      const r = await api.getMyPerformanceRequests({ page: list.page + 1, limit: 20 });
      setList((s) => ({ ...s, items: [...s.items, ...r.data.requests], page: r.data.page, hasMore: r.data.hasMore, more: false }));
    } catch (e) {
      setList((s) => ({ ...s, more: false, error: errMsg(e, "Failed to load more.") }));
    }
  };

  const teacher = opts.teachers.find((t) => t.id === teacherId);
  const cats = teacher?.categories || [];
  const custom = pick === "other" || (teacher && cats.length === 0);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setFormError("");
    setSent("");
    if (!teacherId) return setFormError("Choose a teacher.");
    if (!custom && !pick) return setFormError("Pick what you did, or choose “Something else”.");
    if (custom && reason.trim().length < 2) return setFormError("Describe what you did (at least 2 characters).");
    setBusy(true);
    try {
      await api.createPerformanceRequest({
        teacherId,
        ...(custom ? { label: reason.trim() } : { categoryId: pick }),
        note: note.trim(),
      });
      setSent(`Request sent to ${teacher?.name || "your teacher"}.`);
      setPick(""); setReason(""); setNote("");
      setTick((t) => t + 1);
    } catch (err) {
      setFormError(errMsg(err, "Couldn't send your request. Please try again."));
    } finally {
      setBusy(false);
    }
  };

  const cancel = async (id) => {
    setCancelError("");
    try {
      await api.cancelPerformanceRequest(id);
      setTick((t) => t + 1);
    } catch (err) {
      setCancelError(errMsg(err, "Couldn't cancel that request."));
      setTick((t) => t + 1);
    }
  };

  return (
    <div className="space-y-3">
      <section className="dashboard-card p-4 sm:p-5">
        <h3 className="text-base font-bold text-foreground tracking-tight">Missed points?</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          If you did something worth points and your teacher forgot to award them, send a request. They&apos;ll approve or decline it.
        </p>

        {opts.loading ? (
          <div className="flex items-center gap-2 py-8 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
        ) : opts.error ? (
          <p role="alert" className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400">{opts.error}</p>
        ) : opts.teachers.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">No teachers are assigned to your class yet.</p>
        ) : (
          <form onSubmit={submit} noValidate className="mt-4 space-y-3">
            <div>
              <label htmlFor="rq-teacher" className={labelCls}>Teacher</label>
              <NativeSelect id="rq-teacher" value={teacherId} onChange={(e) => { setTeacherId(e.target.value); setPick(""); setFormError(""); }}
                className={`${inputCls} h-10 cursor-pointer`}>
                {opts.teachers.map((t) => <option key={t.id} value={t.id}>{t.name}{t.subjects.length ? ` · ${t.subjects.join(", ")}` : ""}</option>)}
              </NativeSelect>
            </div>

            <div>
              <span className={labelCls}>What did you do?</span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Reason">
                {cats.map((c) => (
                  <button key={c.id} type="button" aria-pressed={pick === c.id} onClick={() => { setPick(c.id); setFormError(""); }}
                    className={`h-9 px-3 rounded-full border text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                      pick === c.id ? "border-primary bg-primary/10 text-primary" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary"
                    }`}>
                    {c.label}
                    <span className={`px-1.5 py-0.5 rounded-md text-[10px] tabular-nums ${pointsChipClass(c.points)}`}>{formatPoints(c.points)}</span>
                  </button>
                ))}
                <button type="button" aria-pressed={custom} onClick={() => { setPick("other"); setFormError(""); }}
                  className={`h-9 px-3 rounded-full border text-xs font-bold cursor-pointer transition-colors ${
                    custom ? "border-primary bg-primary/10 text-primary" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary"
                  }`}>
                  Something else
                </button>
              </div>
            </div>

            {custom && (
              <div>
                <label htmlFor="rq-reason" className={labelCls}>Describe it</label>
                <input id="rq-reason" value={reason} maxLength={40} onChange={(e) => { setReason(e.target.value); setFormError(""); }}
                  placeholder="e.g. Led the lab demonstration" className={`${inputCls} h-10`} />
                <p className="mt-1 text-[11px] text-slate-400">Your teacher decides how many points this is worth.</p>
              </div>
            )}

            <div>
              <label htmlFor="rq-note" className={labelCls}>Note to teacher (optional)</label>
              <textarea id="rq-note" rows={2} value={note} maxLength={300} onChange={(e) => setNote(e.target.value)}
                placeholder="When did it happen? Anything that helps them remember." className={`${inputCls} py-2 resize-none`} />
            </div>

            {formError && <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-start gap-1.5"><AlertCircle size={14} className="shrink-0 mt-px" />{formError}</p>}
            {sent && <p role="status" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5"><CheckCircle2 size={14} />{sent}</p>}

            <div className="flex justify-end">
              <button type="submit" disabled={busy}
                className="h-10 px-6 rounded-full bg-primary text-white text-xs font-bold hover:opacity-90 disabled:opacity-60 disabled:pointer-events-none inline-flex items-center gap-2 cursor-pointer">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send size={14} />} Send request
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="dashboard-card overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
          <p className="text-sm font-bold text-foreground">My requests</p>
        </div>
        {cancelError && <p role="alert" className="px-4 py-2 text-xs font-semibold text-rose-600 bg-rose-50 dark:bg-rose-500/10">{cancelError}</p>}
        {list.loading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
        ) : list.error && list.items.length === 0 ? (
          <p className="py-10 px-6 text-center text-sm font-semibold text-foreground">{list.error}</p>
        ) : list.items.length === 0 ? (
          <div className="py-12 px-6 text-center">
            <Clock className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600 mb-2" />
            <p className="text-sm font-semibold text-foreground">No requests yet</p>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {list.items.map((r) => {
                const st = STATUS[r.status];
                return (
                  <li key={r.id} className="px-3 sm:px-4 py-3 flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-foreground">{r.label}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${st.cls}`}>{st.label}</span>
                        {r.status === "APPROVED" && r.awardedPoints != null && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums ${pointsChipClass(r.awardedPoints)}`}>{formatPoints(r.awardedPoints)} pts</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{r.teacherName} · {when(r.createdAt)}</p>
                      {r.note && <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">“{r.note}”</p>}
                      {r.teacherNote && <p className="text-xs text-slate-600 dark:text-slate-300 mt-1"><span className="font-bold">Teacher:</span> {r.teacherNote}</p>}
                    </div>
                    {r.status === "PENDING" && (
                      <button type="button" onClick={() => cancel(r.id)} aria-label={`Cancel request ${r.label}`}
                        className="shrink-0 h-8 px-3 rounded-full border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-600 inline-flex items-center gap-1 cursor-pointer">
                        <X size={12} /> Cancel
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            {list.hasMore && (
              <div className="p-3 border-t border-slate-100 dark:border-slate-800 text-center">
                <button type="button" onClick={loadMore} disabled={list.more}
                  className="h-9 px-5 rounded-full text-xs font-bold text-primary bg-primary/10 hover:bg-primary/15 disabled:opacity-60 cursor-pointer">
                  {list.more ? "Loading…" : "Show more"}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
