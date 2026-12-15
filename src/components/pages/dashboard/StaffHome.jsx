"use client";

import Link from "next/link";
import { Database, BookOpen, Calendar, ShieldCheck, ArrowRight } from "lucide-react";
import PageWrapper from "@/components/common/PageWrapper";
import { useAuthStore } from "@/store/authStore";
import { DashboardHeader } from "@/components/pages/dashboard/dashboardpage/SharedUI";

const AUTHORITIES = [
  { perm: "MANAGE_ACCOUNTS", label: "Manage accounts", desc: "Create and manage student, teacher and staff accounts.", href: "/dashboard/insert", icon: Database },
  { perm: "MANAGE_ACADEMICS", label: "Plan academics", desc: "Classes, sections, teacher allocation and timetables.", href: "/dashboard/academics", icon: BookOpen },
  { perm: "MANAGE_EVENTS", label: "Manage events", desc: "Create and edit events on the calendar.", href: "/dashboard/events", icon: Calendar },
];

/** Landing page for non-teaching staff: shows only what the principal has granted. */
export default function StaffHome() {
  const user = useAuthStore((s) => s.user);
  const perms = user?.permissions || [];
  const mine = AUTHORITIES.filter((a) => perms.includes(a.perm));

  return (
    <PageWrapper className="max-w-5xl mx-auto space-y-6">
      <DashboardHeader role="STAFF" displayName={user?.name || "there"} schoolName={user?.school?.name || "Your institution"} />
      {mine.length === 0 ? (
        <div className="report-card p-8 text-center shadow-sm">
          <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
            <ShieldCheck size={20} />
          </span>
          <p className="text-sm font-semibold text-foreground">No extra authorities yet</p>
          <p className="mx-auto mt-1 max-w-sm text-xs text-slate-500">
            Your principal can give you access to tasks such as managing accounts or planning academics. You can still view the events calendar.
          </p>
          <Link href="/dashboard/events" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            Open events <ArrowRight size={13} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mine.map((a) => (
            <Link key={a.perm} href={a.href} className="report-card p-5 shadow-sm hover:border-primary/40 transition-colors flex flex-col gap-3">
              <span className="stat-icon-box stat-icon-violet"><a.icon size={18} /></span>
              <div>
                <p className="text-sm font-bold text-foreground">{a.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{a.desc}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary">Open <ArrowRight size={13} /></span>
            </Link>
          ))}
        </div>
      )}
    </PageWrapper>
  );
}
