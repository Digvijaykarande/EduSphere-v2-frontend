"use client";

import { ScrollText, Search } from "lucide-react";

import PageWrapper from "@/components/common/PageWrapper";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DataTable from "@/components/admin/DataTable";
import StatusBadge from "@/components/admin/StatusBadge";
import { useListQuery } from "@/components/admin/useListQuery";
import { AUDIT_LABELS, fmtDate } from "@/components/admin/constants";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { api } from "@/lib/api";

const GROUPS = [
  ["school", "Institutions"],
  ["principal", "Principals"],
  ["user", "Users"],
  ["admin", "Admins"],
  ["settings", "Settings"],
];

const TONE = (a) => (a.endsWith("delete") || a.endsWith("suspend") || a.endsWith("deactivate") ? "red" : a.endsWith("create") ? "green" : a.includes("reset") ? "amber" : "violet");

export default function AuditPage() {
  const list = useListQuery(api.getAdminAudit, { search: "", action: "ALL" }, { limit: 25 });

  const columns = [
    { key: "when", header: "When", cell: (a) => <span className="font-mono text-xs text-slate-500">{fmtDate(a.createdAt, true)}</span> },
    { key: "action", header: "Action", cell: (a) => <StatusBadge tone={TONE(a.action)}>{AUDIT_LABELS[a.action] || a.action}</StatusBadge> },
    { key: "target", header: "Target", cell: (a) => <span className="truncate">{a.targetLabel || "—"}</span> },
    { key: "actor", header: "By", hideOn: "md", cell: (a) => a.actorName || "—" },
    { key: "ip", header: "IP", hideOn: "lg", cell: (a) => <span className="font-mono text-xs text-slate-400">{a.ip || "—"}</span> },
  ];

  return (
    <PageWrapper className="max-w-6xl mx-auto space-y-6">
      <AdminPageHeader title="Audit log" description="A permanent record of sensitive administrative actions. Passwords are never logged." />
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input className="pl-9" placeholder="Search by admin, target or action…" value={list.filters.search} onChange={(e) => list.update({ search: e.target.value })} />
        </div>
        <div className="md:w-52">
          <NativeSelect value={list.filters.action} onChange={(e) => list.update({ action: e.target.value })} aria-label="Category">
            <option value="ALL">All actions</option>
            {GROUPS.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </NativeSelect>
        </div>
      </div>
      <DataTable columns={columns} rows={list.items} loading={list.loading} error={list.error} emptyIcon={ScrollText} emptyText="No activity recorded yet." pagination={list.pagination} />
    </PageWrapper>
  );
}
