"use client";

import { Label } from "@/components/ui/label";

/** Label + control + hint/error wrapper so forms stay uniform. */
export default function Field({ label, htmlFor, hint, error, required, children, className = "" }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label ? (
        <Label htmlFor={htmlFor} className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {label}
          {required ? <span className="text-rose-500"> *</span> : null}
        </Label>
      ) : null}
      {children}
      {error ? (
        <p className="text-[11px] text-rose-600 dark:text-rose-400">{error}</p>
      ) : hint ? (
        <p className="text-[11px] text-slate-400 dark:text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}
