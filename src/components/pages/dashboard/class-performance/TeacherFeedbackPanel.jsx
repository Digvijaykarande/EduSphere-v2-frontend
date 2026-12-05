"use client";

import { useEffect, useState } from "react";
import { AlertCircle, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import StarRating from "./StarRating";
import { Averages, Distribution, periodLabel } from "./FeedbackCharts";

export default function TeacherFeedbackPanel() {
  const [state, setState] = useState({ loading: true, data: null, error: "" });

  useEffect(() => {
    let cancelled = false;
    api.getMyTeacherFeedbackSummary()
      .then((r) => !cancelled && setState({ loading: false, data: r.data, error: "" }))
      .catch((e) => !cancelled && setState({ loading: false, data: null, error: e instanceof ApiError ? e.message : "Failed to load feedback." }));
    return () => { cancelled = true; };
  }, []);

  const { loading, data, error } = state;

  if (loading) return <div className="dashboard-card flex items-center justify-center gap-2 py-16 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading feedback…</div>;
  if (error) return (
    <div className="dashboard-card py-12 px-6 text-center">
      <AlertCircle className="mx-auto h-7 w-7 text-rose-500 mb-2" />
      <p className="text-sm font-semibold text-foreground">{error}</p>
    </div>
  );

  const note = (
    <div className="rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 flex items-start gap-3">
      <ShieldCheck size={16} className="text-primary shrink-0 mt-0.5" />
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        Student feedback is anonymous. Results appear once at least {data.minRequired} students have responded, and comments are shown in random order.
      </p>
    </div>
  );

  if (data.hidden) {
    return (
      <div className="space-y-3">
        {note}
        <div className="dashboard-card py-14 px-6 text-center">
          <EyeOff className="mx-auto h-9 w-9 text-slate-300 dark:text-slate-600 mb-3" />
          <p className="text-sm font-bold text-foreground">Not enough responses yet</p>
          <p className="text-xs text-slate-500 mt-1">{data.respondents} of {data.minRequired} students have responded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {note}
      <Averages data={data} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Distribution distribution={data.distribution} total={data.total} />
        <div className="dashboard-card p-4 space-y-4">
          <div>
            <p className="text-sm font-bold text-foreground mb-2">Monthly trend</p>
            {data.trend.length === 0 ? (
              <p className="text-xs text-slate-500">Shown once a month has {data.minRequired}+ responses.</p>
            ) : (
              <ul className="space-y-1.5">
                {data.trend.map((t) => (
                  <li key={t.period} className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-500">{periodLabel(t.period)}</span>
                    <span className="flex items-center gap-2"><StarRating value={t.overall} size={13} /><b className="tabular-nums w-8 text-right">{t.overall}</b></span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {data.classes.length > 0 && (
            <div>
              <p className="text-sm font-bold text-foreground mb-2">By class</p>
              <ul className="space-y-1.5">
                {data.classes.map((c) => (
                  <li key={c.label} className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-slate-500">Class {c.label} · {c.total} responses</span>
                    <b className="tabular-nums">{c.overall}</b>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="dashboard-card overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
          <p className="text-sm font-bold text-foreground">Comments</p>
        </div>
        {data.comments.length === 0 ? (
          <p className="py-10 px-6 text-center text-xs text-slate-500">No written comments yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {data.comments.map((c, i) => (
              <li key={i} className="px-4 py-3">
                <StarRating value={c.overall} size={13} />
                <p className="text-sm text-foreground mt-1 whitespace-pre-wrap break-words">{c.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
