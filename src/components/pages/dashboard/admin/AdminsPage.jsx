"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Plus, ShieldCheck, UserCheck, UserX } from "lucide-react";

import PageWrapper from "@/components/common/PageWrapper";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import CredentialsDialog from "@/components/admin/CredentialsDialog";
import Field from "@/components/admin/Field";
import { ActiveBadge } from "@/components/admin/StatusBadge";
import { fmtDate } from "@/components/admin/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter } from "@/components/ui/modal";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

export default function AdminsPage() {
  const me = useAuthStore((s) => s.user);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState(null);
  const [creds, setCreds] = useState(null);
  const [toggle, setToggle] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await api.getAdminAdmins();
      setRows(res.data.items);
      setError(null);
    } catch (e) {
      setError(e?.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = async (e) => {
    e.preventDefault();
    setBusy(true);
    setFormError(null);
    try {
      const res = await api.createAdminAdmin(form);
      setOpen(false);
      setForm({ name: "", email: "" });
      setCreds(res.data);
      load();
    } catch (err) {
      setFormError(err?.message || "Could not create the admin");
    } finally {
      setBusy(false);
    }
  };

  const columns = [
    {
      key: "name",
      header: "Admin",
      cell: (a) => (
        <div className="min-w-0">
          <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">
            {a.name} {a._id === me?._id ? <span className="text-[11px] font-normal text-slate-400">(you)</span> : null}
          </p>
          <p className="text-[11px] text-slate-400 font-mono truncate">{a.email}</p>
        </div>
      ),
    },
    { key: "last", header: "Last login", hideOn: "md", cell: (a) => fmtDate(a.lastLogin, true) },
    { key: "created", header: "Added", hideOn: "lg", cell: (a) => fmtDate(a.createdAt) },
    { key: "status", header: "Status", cell: (a) => <ActiveBadge active={a.isActive} /> },
    {
      key: "actions",
      header: "",
      className: "text-right",
      cell: (a) =>
        a._id === me?._id ? null : (
          <button
            type="button"
            title={a.isActive ? "Deactivate" : "Activate"}
            onClick={() => setToggle(a)}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors ${
              a.isActive ? "hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10" : "hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
            }`}
          >
            {a.isActive ? <UserX size={15} /> : <UserCheck size={15} />}
          </button>
        ),
    },
  ];

  return (
    <PageWrapper className="max-w-4xl mx-auto space-y-6">
      <AdminPageHeader
        title="Platform admins"
        description="People who can manage institutions and platform settings."
        actions={<Button onClick={() => setOpen(true)}><Plus size={16} /> Add admin</Button>}
      />

      <DataTable columns={columns} rows={rows} loading={loading} error={error} emptyIcon={ShieldCheck} emptyText="No admins found." />

      <Modal isOpen={open} onClose={busy ? undefined : () => setOpen(false)}>
        <ModalContent maxWidth="max-w-md">
          <ModalHeader>
            <ModalTitle>Add platform admin</ModalTitle>
            <ModalDescription>They get full control of the platform. A temporary password is generated.</ModalDescription>
          </ModalHeader>
          <form onSubmit={create} className="flex min-h-0 flex-1 flex-col">
            <ModalBody>
              <Field label="Full name" required><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required minLength={2} /></Field>
              <Field label="E-mail" required hint="Also used as their login ID."><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></Field>
              {formError ? <p className="text-xs text-rose-600">{formError}</p> : null}
            </ModalBody>
            <ModalFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={busy}>Cancel</Button>
              <Button type="submit" disabled={busy}>{busy ? <Loader2 size={15} className="animate-spin" /> : null} Create admin</Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>

      <ConfirmDialog
        open={!!toggle}
        onClose={() => setToggle(null)}
        onConfirm={async () => {
          if (!toggle) return;
          await api.setAdminUserStatus(toggle.slug, !toggle.isActive);
          load();
        }}
        title={toggle?.isActive ? "Deactivate this admin?" : "Activate this admin?"}
        description={toggle ? toggle.name : ""}
        confirmLabel={toggle?.isActive ? "Deactivate" : "Activate"}
        destructive={!!toggle?.isActive}
      />
      <CredentialsDialog open={!!creds} onClose={() => setCreds(null)} title="Admin created" subtitle={creds?.name} loginId={creds?.loginId} password={creds?.temporaryPassword} emailSent={creds?.emailSent} />
    </PageWrapper>
  );
}
