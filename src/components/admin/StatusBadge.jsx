import { cn } from "@/lib/utils";

const TONES = {
  green: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20",
  red: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/20",
  amber: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20",
  blue: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20",
  violet: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20",
  slate: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
};

export const STATE_TONE = {
  ACTIVE: ["green", "Active"],
  TRIAL: ["blue", "Trial"],
  EXPIRED: ["amber", "Expired"],
  SUSPENDED: ["red", "Suspended"],
};

export default function StatusBadge({ tone = "slate", children, dot = true, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
        TONES[tone] || TONES.slate,
        className
      )}
    >
      {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" /> : null}
      {children}
    </span>
  );
}

export function SchoolStateBadge({ state }) {
  const [tone, label] = STATE_TONE[state] || ["slate", state || "—"];
  return <StatusBadge tone={tone}>{label}</StatusBadge>;
}

export function ActiveBadge({ active }) {
  return (
    <StatusBadge tone={active ? "green" : "red"}>{active ? "Active" : "Inactive"}</StatusBadge>
  );
}
