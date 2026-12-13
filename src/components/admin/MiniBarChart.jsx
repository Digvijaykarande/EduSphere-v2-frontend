"use client";

/** Lightweight bar chart (no chart lib) for small trend widgets. data: [{label, count}] */
export default function MiniBarChart({ data = [], height = 140 }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <div className="flex items-end justify-between gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={`${d.label}-${i}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300">{d.count}</span>
          <div
            className="w-full max-w-[44px] rounded-t-md bg-gradient-to-t from-indigo-600 to-indigo-400 transition-all duration-500"
            style={{ height: `${Math.max(4, (d.count / max) * (height - 44))}px`, opacity: d.count ? 1 : 0.25 }}
          />
          <span className="text-[10px] font-medium text-slate-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
