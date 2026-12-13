"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

import PageWrapper from "@/components/common/PageWrapper";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Field from "@/components/admin/Field";
import ModuleToggleGrid from "@/components/admin/ModuleToggleGrid";
import { PLAN_LABELS } from "@/components/admin/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { NativeSelect } from "@/components/ui/native-select";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";

function Card({ title, description, children, footer }) {
  return (
    <div className="report-card p-5 shadow-sm space-y-4">
      <div>
        <h3 className="text-base font-display font-semibold text-foreground">{title}</h3>
        {description ? <p className="text-xs text-slate-400 mt-0.5">{description}</p> : null}
      </div>
      {children}
      {footer}
    </div>
  );
}

function ToggleRow({ title, description, checked, onChange, danger }) {
  return (
    <div className={`flex items-start justify-between gap-4 rounded-xl border px-4 py-3 ${danger && checked ? "border-amber-300 bg-amber-50/60 dark:border-amber-500/30 dark:bg-amber-500/5" : "border-slate-200 dark:border-slate-800"}`}>
      <div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} aria-label={title} />
    </div>
  );
}

function SaveRow({ busy, saved, error, onSave }) {
  return (
    <div className="flex items-center gap-3">
      <Button onClick={onSave} disabled={busy}>{busy ? <Loader2 size={15} className="animate-spin" /> : null} Save</Button>
      {saved ? <span className="inline-flex items-center gap-1 text-xs text-emerald-600"><Check size={14} /> Saved</span> : null}
      {error ? <span className="text-xs text-rose-600">{error}</span> : null}
    </div>
  );
}

export default function SettingsPage() {
  const [s, setS] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [error, setError] = useState(null);
  const [state, setState] = useState({});

  useEffect(() => {
    api.getAdminSettings().then((r) => setS(r.data.settings)).catch((e) => setError(e.message));
    api.getAdminCatalog().then((r) => setCatalog(r.data)).catch(() => {});
  }, []);

  const save = (key, pick) => async () => {
    setState((p) => ({ ...p, [key]: { busy: true } }));
    try {
      const res = await api.updateAdminSettings(pick(s));
      setS(res.data.settings);
      setState((p) => ({ ...p, [key]: { saved: true } }));
      setTimeout(() => setState((p) => ({ ...p, [key]: {} })), 2500);
    } catch (e) {
      setState((p) => ({ ...p, [key]: { error: e?.message || "Failed to save" } }));
    }
  };

  if (error) return <PageWrapper className="max-w-3xl mx-auto"><p className="text-sm text-rose-600">{error}</p></PageWrapper>;
  if (!s) {
    return (
      <PageWrapper className="max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-16" /><Skeleton className="h-48" /><Skeleton className="h-48" />
      </PageWrapper>
    );
  }

  const set = (patch) => setS((v) => ({ ...v, ...patch }));
  const sub = s.defaultSubscription || {};
  const setSub = (patch) => set({ defaultSubscription: { ...sub, ...patch } });

  return (
    <PageWrapper className="max-w-4xl mx-auto space-y-6">
      <AdminPageHeader title="Platform settings" description="Global switches and defaults for every institution." />

      <Card
        title="Branding & support"
        description="Shown to users on sign-in and support screens."
        footer={<SaveRow {...(state.general || {})} onSave={save("general", (v) => ({ platformName: v.platformName, tagline: v.tagline, supportEmail: v.supportEmail, supportPhone: v.supportPhone }))} />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Platform name"><Input value={s.platformName} onChange={(e) => set({ platformName: e.target.value })} /></Field>
          <Field label="Tagline"><Input value={s.tagline} onChange={(e) => set({ tagline: e.target.value })} /></Field>
          <Field label="Support e-mail"><Input type="email" value={s.supportEmail} onChange={(e) => set({ supportEmail: e.target.value })} /></Field>
          <Field label="Support phone"><Input value={s.supportPhone} onChange={(e) => set({ supportPhone: e.target.value })} /></Field>
        </div>
      </Card>

      <Card
        title="Access & availability"
        footer={<SaveRow {...(state.access || {})} onSave={save("access", (v) => ({ allowPublicSchoolRegistration: v.allowPublicSchoolRegistration, maintenanceMode: v.maintenanceMode, maintenanceMessage: v.maintenanceMessage }))} />}
      >
        <ToggleRow
          title="Allow public institution sign-up"
          description="When off, only platform admins can create institutions (recommended)."
          checked={!!s.allowPublicSchoolRegistration}
          onChange={(v) => set({ allowPublicSchoolRegistration: v })}
        />
        <ToggleRow
          title="Maintenance mode"
          description="Blocks every institution user from logging in or using the app. Platform admins are not affected."
          checked={!!s.maintenanceMode}
          onChange={(v) => set({ maintenanceMode: v })}
          danger
        />
        <Field label="Maintenance message" hint="Shown to users while maintenance mode is on.">
          <Textarea rows={2} maxLength={300} value={s.maintenanceMessage} onChange={(e) => set({ maintenanceMessage: e.target.value })} />
        </Field>
      </Card>

      <Card
        title="Defaults for new institutions"
        description="Applied when a new institution is created. Existing institutions are not changed."
        footer={<SaveRow {...(state.defaults || {})} onSave={save("defaults", (v) => ({ defaultModules: v.defaultModules, defaultSubscription: { plan: v.defaultSubscription?.plan, trialDays: Number(v.defaultSubscription?.trialDays) || 0, maxStudents: Number(v.defaultSubscription?.maxStudents) || 0, maxTeachers: Number(v.defaultSubscription?.maxTeachers) || 0 } }))} />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Field label="Plan">
            <NativeSelect value={sub.plan || "TRIAL"} onChange={(e) => setSub({ plan: e.target.value })}>
              {(catalog?.plans || Object.keys(PLAN_LABELS)).map((p) => <option key={p} value={p}>{PLAN_LABELS[p] || p}</option>)}
            </NativeSelect>
          </Field>
          <Field label="Trial days" hint="Only for Trial plan"><Input type="number" min={0} value={sub.trialDays ?? 0} onChange={(e) => setSub({ trialDays: e.target.value })} /></Field>
          <Field label="Max students" hint="0 = unlimited"><Input type="number" min={0} value={sub.maxStudents ?? 0} onChange={(e) => setSub({ maxStudents: e.target.value })} /></Field>
          <Field label="Max teachers" hint="0 = unlimited"><Input type="number" min={0} value={sub.maxTeachers ?? 0} onChange={(e) => setSub({ maxTeachers: e.target.value })} /></Field>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">Modules enabled by default</p>
          <ModuleToggleGrid value={s.defaultModules || {}} onChange={(v) => set({ defaultModules: v })} catalog={catalog?.modules} />
        </div>
      </Card>
    </PageWrapper>
  );
}
