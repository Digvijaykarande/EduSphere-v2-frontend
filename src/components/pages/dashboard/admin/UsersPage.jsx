"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound, Search, UserCheck, UserX, Users } from "lucide-react";

import PageWrapper from "@/components/common/PageWrapper";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import CredentialsDialog from "@/components/admin/CredentialsDialog";
import StatusBadge, { ActiveBadge } from "@/components/admin/StatusBadge";
import { useListQuery } from "@/components/admin/useListQuery";
import { ROLE_LABELS, fmtDate } from "@/components/admin/constants";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

const ROLE_TONE = { SUPER_ADMIN: "violet", SCHOOL: "blue", TEACHER: "green", STUDENT: "amber", STAFF: "slate" };

export default function UsersPage() {
  const me = useAuthStore((s) => s.user);
  const list = useListQuery(api.getAdminUsers, { search: "", role: "ALL", status: "ALL" }, { limit: 20 });
  const [confirm, setConfirm] = useState(null); // { type: "status"|"reset", user }
  const [creds, setCreds] = useState(null);

  const act = async () => {
    if (!confirm) return;
    const { type, user } = confirm;
    if (type === "status") {
      await api.setAdminUserStatus(user.slug, !user.isActive);
    } else {
      const res = await api.resetAdminUserPassword(user.slug);
      setCreds({ name: user.name, loginId: res.data.loginId, password: res.data.temporaryPassword });
    }
    list.reload();
  };

  const stop = (fn) => (e) => {
    e.stopPropagation();
    fn();
  };

  const columns = [
    {
      key: "user",
      header: "User",
      cell: (u) => (
        <div className="min-w-0">
          <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{u.name}</p>
          <p className="text-[11px] text-slate-400 font-mono truncate">{u.email}</p>
        </div>
      ),
    },
    { key: "role", header: "Role", cell: (u) => <StatusBadge tone={ROLE_TONE[u.role]} dot={false}>{ROLE_LABELS[u.role] || u.role}</StatusBadge> },
    {
      key: "school",
      header: "Institution",
      hideOn: "md",
      cell: (u) =>
        u.school ? (
          <Link href={`/dashboard/admin/schools/${u.school.slug}`} className="text-primary hover:underline" onClick={(e) => e.stopPropagation()}>
            {u.school.schoolName}
          </Link>
        ) : (
          <span className="text-slate-400">Platform</span>
        ),
    },
    { key: "last", header: "Last login", hideOn: "lg", cell: (u) => fmtDate(u.lastLogin, true) },
    { key: "status", header: "Status", cell: (u) => <ActiveBadge active={u.isActive} /> },
    {
      key: "actions",
      header: "",
      className: "text-right",
      cell: (u) => (
        <div className="flex justify-end gap-1">
          <button
            type="button"
            title="Reset password"
            onClick={stop(() => setConfirm({ type: "reset", user: u }))}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
          >
            <KeyRound size={15} />
          </button>
          {u._id !== me?._id ? (
            <button
              type="button"
              title={u.isActive ? "Deactivate" : "Activate"}
              onClick={stop(() => setConfirm({ type: "status", user: u }))}
              className={`flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors ${
                u.isActive ? "hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10" : "hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
              }`}
            >
              {u.isActive ? <UserX size={15} /> : <UserCheck size={15} />}
            </button>
          ) : null}
        </div>
      ),
    },
  ];

  const u = confirm?.user;

  return (
    <PageWrapper className="max-w-6xl mx-auto space-y-6">
      <AdminPageHeader title="Users" description="Every account across all institutions. Activate, deactivate or reset passwords." />

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input className="pl-9" placeholder="Search by name or e-mail…" value={list.filters.search} onChange={(e) => list.update({ search: e.target.value })} />
        </div>
        <div className="grid grid-cols-2 gap-3 md:w-80">
          <NativeSelect value={list.filters.role} onChange={(e) => list.update({ role: e.target.value })} aria-label="Role">
            <option value="ALL">All roles</option>
            {Object.entries(ROLE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </NativeSelect>
          <NativeSelect value={list.filters.status} onChange={(e) => list.update({ status: e.target.value })} aria-label="Status">
            <option value="ALL">All status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </NativeSelect>
        </div>
      </div>

      <DataTable columns={columns} rows={list.items} loading={list.loading} error={list.error} emptyIcon={Users} emptyText="No users match your filters." pagination={list.pagination} />

      <ConfirmDialog
        open={confirm?.type === "status"}
        onClose={() => setConfirm(null)}
        onConfirm={act}
        title={u?.isActive ? "Deactivate this user?" : "Activate this user?"}
        description={u ? `${u.name} (${ROLE_LABELS[u.role] || u.role})${u.isActive ? " will be signed out and blocked from logging in." : " will be able to log in again."}` : ""}
        confirmLabel={u?.isActive ? "Deactivate" : "Activate"}
        destructive={!!u?.isActive}
      />
      <ConfirmDialog
        open={confirm?.type === "reset"}
        onClose={() => setConfirm(null)}
        onConfirm={act}
        title="Reset password?"
        description={u ? `A new temporary password is issued for ${u.name} and they are signed out everywhere.` : ""}
        confirmLabel="Reset password"
      />
      <CredentialsDialog open={!!creds} onClose={() => setCreds(null)} title="New temporary password" subtitle={creds?.name} loginId={creds?.loginId} password={creds?.password} />
    </PageWrapper>
  );
}
