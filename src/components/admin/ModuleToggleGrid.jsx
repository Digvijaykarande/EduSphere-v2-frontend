"use client";

import { Switch } from "@/components/ui/switch";
import { MODULE_FALLBACK } from "./constants";

/** On/off grid for the platform feature modules. value: { [key]: boolean } */
export default function ModuleToggleGrid({ value = {}, onChange, catalog, disabled }) {
  const modules = catalog?.length ? catalog : MODULE_FALLBACK;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {modules.map((m) => {
        const on = value[m.key] !== false;
        return (
          <div
            key={m.key}
            className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-3.5 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{m.label}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{m.description}</p>
            </div>
            <Switch
              checked={on}
              disabled={disabled}
              onCheckedChange={(v) => onChange?.({ ...value, [m.key]: v })}
              aria-label={`Toggle ${m.label}`}
            />
          </div>
        );
      })}
    </div>
  );
}
