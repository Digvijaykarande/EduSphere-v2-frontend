"use client";

import StarRating from "./StarRating";

export const periodLabel = (p) =>
  new Date(Number(p.slice(0, 4)), Number(p.slice(5)) - 1, 1).toLocaleDateString(undefined, { month: "short", year: "numeric" });

export function ScoreCard({ label, value, sub }) {
  return (
    <div className="dashboard-card px-4 py-3">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="text-2xl font-extrabold text-foreground tabular-nums leading-tight">{value ?? "—"}</p>
      {typeof value === "number" ? <StarRating value={value} size={14} /> : null}
      {sub && <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );
}

export function Averages({ data }) {
  const a = data.averages;
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <ScoreCard label="Overall" value={a.overall} sub={`${data.total} response${data.total === 1 ? "" : "s"}`} />
      <ScoreCard label="Explains clearly" value={a.clarity} />
      <ScoreCard label="Engaging" value={a.engagement} />
      <ScoreCard label="Supportive" value={a.support} />
    </div>
  );
}

export function Distribution({ distribution, total }) {
  return (
    <div className="dashboard-card p-4">
      <p className="text-sm font-bold text-foreground mb-3">Rating spread</p>
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((n) => {
          const c = distribution[n] || 0;
          return (
            <div key={n} className="flex items-center gap-3">
              <span className="w-8 text-xs font-bold text-slate-500 tabular-nums">{n} ★</span>
              <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500" style={{ width: `${total ? (c / total) * 100 : 0}%` }} />
              </div>
              <span className="w-7 text-right text-xs text-slate-500 tabular-nums">{c}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
