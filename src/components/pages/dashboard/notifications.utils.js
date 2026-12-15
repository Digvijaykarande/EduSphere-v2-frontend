import { CalendarDays, ClipboardList, FileText, Bell, UserCheck, FileClock } from "lucide-react";

export const NOTIFICATION_META = {
  leave: { icon: FileClock, tone: "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400" },
  assignment: { icon: ClipboardList, tone: "bg-blue-50 text-blue-500 dark:bg-blue-500/10 dark:text-blue-400" },
  exam: { icon: FileText, tone: "bg-indigo-50 text-indigo-500 dark:bg-indigo-500/10 dark:text-indigo-400" },
  event: { icon: CalendarDays, tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
  account: { icon: UserCheck, tone: "bg-violet-50 text-violet-500 dark:bg-violet-500/10 dark:text-violet-400" },
  info: { icon: Bell, tone: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400" },
};

/** "5 min ago", "Yesterday", "12 Dec" */
export function timeAgo(date) {
  const d = new Date(date);
  const diff = Date.now() - d.getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min} min ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} hr ago`;
  const days = Math.floor(hr / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
