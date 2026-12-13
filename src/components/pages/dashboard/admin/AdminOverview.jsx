"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, GraduationCap, Users, ShieldAlert, ArrowRight, Clock } from "lucide-react";

import PageWrapper from "@/components/common/PageWrapper";
import { useAuthStore } from "@/store/authStore";
import { api } from "@/lib/api";
import { DashboardHeader, StatsGrid, PanelHeader, EmptyRow } from "../dashboardpage/SharedUI";
import MiniBarChart from "@/components/admin/MiniBarChart";
import { SchoolStateBadge } from "@/components/admin/StatusBadge";
import { AUDIT_LABELS, INSTITUTION_LABELS, PLAN_LABELS, fmtDate, fmtNumber } from "@/components/admin/constants";
import { Skeleton } from "@/components/ui/skeleton";

function Panel({ title, subtitle, href, action, children, className = "" }) {
  return (
    <div className={`report-card p-5 pt-6 shadow-sm ${className}`} style={{ borderTop: "3px solid #6366F1" }}>
      <PanelHeader title={title} subtitle={subtitle} href={href} action={action} />
      {children}
    </div>
  );
}

function BreakdownList({ items, labels }) {
  const total = items.reduce((a, b) => a + b.count, 0) || 1;
  if (!items.length) return <EmptyRow>No data yet.</EmptyRow>;
  return (
    <div className="space-y-3">
      {items.map((it) => (
        <div key={it.key}>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-medium text-slate-600 dark:text-slate-300">{labels[it.key] || it.key}</span>
            <span className="font-mono text-slate-500">{it.count}</span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full rounded-full bg-indigo-500" style={{ width: `${(it.count / total) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminOverview() {
  const user = useAuthStore((s) => s.user);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    api
      .getAdminOverview()
      .then((res) => alive && setData(res.data))
      .catch((e) => alive && setError(e.message));
    return () => {
      alive = false;
    };
  }, []);

  const t = data?.totals;
  const stats = t
    ? [
        { label: "Institutions", value: fmtNumber(t.schools), sub: `${t.activeSchools} active · ${t.suspendedSchools} suspended`, icon: Building2, tone: "violet" },
        { label: "Students", value: fmtNumber(t.students), sub: "Across all institutions", icon: GraduationCap, tone: "blue" },
        { label: "Teachers", value: fmtNumber(t.teachers), sub: `${fmtNumber(t.staff)} non-teaching staff`, icon: Users, tone: "green" },
        { label: "Needs attention", value: fmtNumber(t.expiredSchools + t.expiringSoon), sub: `${t.expiredSchools} expired · ${t.expiringSoon} expiring in 30d`, icon: ShieldAlert, tone: "orange" },
      ]
    : [];

  return (
    <PageWrapper className="max-w-[1600px] mx-auto space-y-6">
      <DashboardHeader role="SUPER_ADMIN" displayName={user?.name || "Admin"} schoolName="EduSphere Platform" />

      {error ? <p className="text-sm text-rose-600">{error}</p> : null}

      <StatsGrid loading={!data && !error} stats={stats} />

      {!data ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 lg:col-span-2" />
          <Skeleton className="h-64" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Panel title="Institutions onboarded" subtitle="New institutions per month (last 6 months)" className="lg:col-span-2">
              <MiniBarChart data={data.growth} />
            </Panel>

            <Panel title="Top institutions" subtitle="By number of students">
              {data.topSchools.length === 0 ? (
                <EmptyRow>No students enrolled yet.</EmptyRow>
              ) : (
                <ul className="space-y-2.5">
                  {data.topSchools.map((s) => (
                    <li key={s._id}>
                      <Link
                        href={`/dashboard/admin/schools/${s.slug}`}
                        className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5 hover:border-primary/40 transition-colors"
                      >
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{s.schoolName}</span>
                        <span className="font-mono text-xs text-slate-500">{fmtNumber(s.students)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Panel title="Recently added" subtitle="Newest institutions" href="/dashboard/admin/schools" action="All">
              {data.recentSchools.length === 0 ? (
                <EmptyRow>No institutions yet — add your first one.</EmptyRow>
              ) : (
                <ul className="space-y-2.5">
                  {data.recentSchools.map((s) => (
                    <li key={s._id}>
                      <Link
                        href={`/dashboard/admin/schools/${s.slug}`}
                        className="flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5 hover:border-primary/40 transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{s.schoolName}</p>
                          <p className="text-[11px] text-slate-400">
                            {INSTITUTION_LABELS[s.institutionType] || "School"} · {fmtDate(s.createdAt)}
                          </p>
                        </div>
                        <SchoolStateBadge state={s.state} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>

            <Panel title="Plans & types" subtitle="How the platform is used">
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">By plan</p>
                  <BreakdownList items={data.byPlan} labels={PLAN_LABELS} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">By type</p>
                  <BreakdownList items={data.byType} labels={INSTITUTION_LABELS} />
                </div>
              </div>
            </Panel>

            <Panel title="Recent activity" subtitle="Latest admin actions" href="/dashboard/admin/audit" action="Audit log">
              {data.recentActivity.length === 0 ? (
                <EmptyRow>No activity recorded yet.</EmptyRow>
              ) : (
                <ul className="space-y-3">
                  {data.recentActivity.map((a) => (
                    <li key={a._id} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500">
                        <Clock size={12} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {AUDIT_LABELS[a.action] || a.action}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {a.targetLabel || "—"} · {a.actorName} · {fmtDate(a.createdAt, true)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </div>

          {data.expiring.length > 0 && (
            <Panel title="Subscriptions expiring soon" subtitle="Renew or follow up within 30 days">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {data.expiring.map((s) => (
                  <Link
                    key={s._id}
                    href={`/dashboard/admin/schools/${s.slug}`}
                    className="flex items-center justify-between rounded-xl border border-amber-200/70 dark:border-amber-500/20 bg-amber-50/50 dark:bg-amber-500/5 px-3.5 py-3 hover:shadow-sm transition-all"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{s.schoolName}</p>
                      <p className="text-[11px] text-amber-700 dark:text-amber-400">Ends {fmtDate(s.subscription?.validUntil)}</p>
                    </div>
                    <ArrowRight size={14} className="text-amber-500 shrink-0" />
                  </Link>
                ))}
              </div>
            </Panel>
          )}
        </>
      )}
    </PageWrapper>
  );
}
