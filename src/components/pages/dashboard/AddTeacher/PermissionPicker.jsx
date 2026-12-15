"use client";

import { ShieldCheck } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { PERMISSION_OPTIONS } from "./constants";

/** Delegate extra authorities to a teacher / staff member (principal only). */
export default function PermissionPicker({ value = [], onChange, disabled }) {
  const toggle = (key, on) =>
    onChange(on ? [...new Set([...value, key])] : value.filter((k) => k !== key));

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-4 space-y-3">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
          <ShieldCheck size={18} />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Extra authorities (optional)</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Let trusted people help run the institution — e.g. add new teachers or plan classes. You can change
            this any time from the credentials table.
          </p>
        </div>
      </div>
      <div className="space-y-2">
        {PERMISSION_OPTIONS.map((p) => (
          <div
            key={p.key}
            className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{p.label}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{p.description}</p>
            </div>
            <Switch checked={value.includes(p.key)} onCheckedChange={(on) => toggle(p.key, on)} disabled={disabled} aria-label={p.label} />
          </div>
        ))}
      </div>
    </div>
  );
}
