"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Building2, Plus, Search } from "lucide-react";

import PageWrapper from "@/components/common/PageWrapper";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DataTable from "@/components/admin/DataTable";
import CredentialsDialog from "@/components/admin/CredentialsDialog";
import { SchoolStateBadge } from "@/components/admin/StatusBadge";
import { useListQuery } from "@/components/admin/useListQuery";
import { INSTITUTION_LABELS, PLAN_LABELS, fmtDate, fmtNumber } from "@/components/admin/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { api } from "@/lib/api";
import CreateSchoolModal from "./CreateSchoolModal";

export default function SchoolsPage() {
  const router = useRouter();
  const list = useListQuery(api.getAdminSchools, { search: "", status: "ALL", type: "ALL", plan: "ALL" });
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api.getAdminCatalog().then((r) => setCatalog(r.data)).catch(() => {});
    api.getAdminSettings().then((r) => setSettings(r.data.settings)).catch(() => {});
  }, []);

  const onCreated = useCallback(
    (data) => {
      setCreating(false);
      setCreated(data);
      list.reload();
    },
    [list]
  );

  const columns = [
    {
      key: "school",
      header: "Institution",
      cell: (s) => (
        <div className="min-w-0">
          <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{s.schoolName}</p>
          <p className="text-[11px] text-slate-400 font-mono">
            {s.schoolCode} · {s.emailDomain}
          </p>
        </div>
      ),
    },
    { key: "type", header: "Type", hideOn: "md", cell: (s) => INSTITUTION_LABELS[s.institutionType] || "School" },
    {
      key: "principal",
      header: "Principal",
      hideOn: "lg",
      cell: (s) => (
        <div className="min-w-0">
          <p className="truncate">{s.owner?.name || "—"}</p>
          <p className="text-[11px] text-slate-400 truncate">{s.owner?.contactEmail || ""}</p>
        </div>
      ),
    },
    {
      key: "people",
      header: "Students / Teachers",
      hideOn: "md",
      cell: (s) => (
        <span className="font-mono text-xs">
          {fmtNumber(s.counts?.students)} / {fmtNumber(s.counts?.teachers)}
        </span>
      ),
    },
    { key: "plan", header: "Plan", hideOn: "lg", cell: (s) => PLAN_LABELS[s.subscription?.plan] || "—" },
    { key: "status", header: "Status", cell: (s) => <SchoolStateBadge state={s.state} /> },
    { key: "created", header: "Added", hideOn: "lg", cell: (s) => fmtDate(s.createdAt) },
  ];

  return (
    <PageWrapper className="max-w-6xl mx-auto space-y-6">
      <AdminPageHeader
        title="Institutions"
        description="Schools, colleges and universities running on the platform."
        actions={
          <Button onClick={() => setCreating(true)}>
            <Plus size={16} /> Add institution
          </Button>
        }
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            className="pl-9"
            placeholder="Search by name, code, domain or city…"
            value={list.filters.search}
            onChange={(e) => list.update({ search: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-3 gap-3 md:w-[480px]">
          <NativeSelect value={list.filters.status} onChange={(e) => list.update({ status: e.target.value })} aria-label="Status">
            <option value="ALL">All status</option>
            <option value="ACTIVE">Active</option>
            <option value="EXPIRED">Expired</option>
            <option value="SUSPENDED">Suspended</option>
          </NativeSelect>
          <NativeSelect value={list.filters.type} onChange={(e) => list.update({ type: e.target.value })} aria-label="Type">
            <option value="ALL">All types</option>
            {Object.entries(INSTITUTION_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </NativeSelect>
          <NativeSelect value={list.filters.plan} onChange={(e) => list.update({ plan: e.target.value })} aria-label="Plan">
            <option value="ALL">All plans</option>
            {Object.entries(PLAN_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </NativeSelect>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={list.items}
        loading={list.loading}
        error={list.error}
        emptyIcon={Building2}
        emptyText="No institutions match. Add your first one to get started."
        onRowClick={(s) => router.push(`/dashboard/admin/schools/${s.slug}`)}
        pagination={list.pagination}
      />

      <CreateSchoolModal
        open={creating}
        onClose={() => setCreating(false)}
        onCreated={onCreated}
        catalog={catalog}
        defaults={settings}
      />

      <CredentialsDialog
        open={!!created}
        onClose={() => setCreated(null)}
        title="Institution created"
        subtitle={created?.school?.schoolName}
        loginId={created?.principal?.loginId}
        password={created?.principal?.temporaryPassword}
        emailSent={created?.emailSent}
        note="Share these with the principal. They must set a new password on first login. You can view or reset them later from the institution page."
      />
    </PageWrapper>
  );
}
