"use client";

import { Star } from "lucide-react";

/** Interactive 1-5 rating (radio group) or, with no onChange, a read-only display. */
export default function StarRating({ value, onChange, label, size = 20, className = "" }) {
  const rounded = Math.round(Number(value) || 0);
  if (!onChange) {
    return (
      <span className={`inline-flex items-center gap-0.5 ${className}`} role="img" aria-label={`${value ?? 0} out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={size} className={n <= rounded ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"} />
        ))}
      </span>
    );
  }
  return (
    <div role="radiogroup" aria-label={label} className={`inline-flex items-center gap-0.5 ${className}`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} star${n === 1 ? "" : "s"}`}
          onClick={() => onChange(value === n ? null : n)}
          className="p-0.5 rounded cursor-pointer hover:scale-110 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
          <Star size={size} className={n <= (value || 0) ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"} />
        </button>
      ))}
    </div>
  );
}
