import { ShieldCheck, Landmark, GraduationCap, Briefcase, BookOpen } from "lucide-react";

export const ROLE_META = {
  "Super Admin": { icon: ShieldCheck, badge: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200/40" },
  Principal: { icon: Landmark, badge: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200/40" },
  Staff: { icon: Briefcase, badge: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200/40" },
  Student: { icon: BookOpen, badge: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-200/40" },
  Teacher: { icon: GraduationCap, badge: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200/40" },
};

export const inputClass =
  "w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-xl py-2.5 px-3.5 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:focus:border-indigo-400 transition-all duration-200 shadow-sm";