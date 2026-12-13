"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Building2, GraduationCap, Users, UserCog, Layers, KeyRound, Eye, EyeOff,
  PauseCircle, PlayCircle, Trash2, Loader2, Check,
} from "lucide-react";

import PageWrapper from "@/components/common/PageWrapper";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import CredentialsDialog from "@/components/admin/CredentialsDialog";
import Field from "@/components/admin/Field";
import ModuleToggleGrid from "@/components/admin/ModuleToggleGrid";
import SubscriptionFields from "@/components/admin/SubscriptionFields";
import { SchoolStateBadge, ActiveBadge } from "@/components/admin/StatusBadge";
import { AUDIT_LABELS, INSTITUTION_LABELS, fmtDate, fmtNumber, toDateInput } from "@/components/admin/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api } from "@/lib/api";

function Section({ title, description, children, className = "" }) {
  return (
    <div className={`report-card p-5 shadow-sm space-y-4 ${className}`}>
      <div>
        <h3 className="text-base font-display font-semibold text-foreground">{title}</h3>
        {description ? <p className="text-xs text-slate-400 mt-0.5">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}

function InfoRow({ label, value, mono }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <span className="text-xs text-slate-500 shrink-0">{label}</span>
      <span className={`text-sm text-right text-slate-800 dark:text-slate-100 break-all ${mono ? "font-mono" : ""}`}>{value || "—"}</span>
    </div>
  );
}

function SaveBar({ busy, saved, error, onSave, label = "Save changes" }) {
  return (
    <div className="flex items-center gap-3 pt-1">
      <Button onClick={onSave} disabled={busy}>
        {busy ? <Loader2 size={15} className="animate-spin" /> : null}
        {label}
      </Button>
      {saved ? (
        <span className="inline-flex items-center gap-1 text-xs text-emerald-600"><Check size={14} /> Saved</span>
      ) : null}
      {error ? <span className="text-xs text-rose-600">{error}</span> : null}
    </div>
  );
}

function useSaver() {
  const [state, setState] = useState({ busy: false, saved: false, error: null });
  const run = async (fn) => {
    setState({ busy: true, saved: false, error: null });
    try {
      await fn();
      setState({ busy: false, saved: true, error: null });
      setTimeout(() => setState((s) => ({ ...s, saved: false })), 2500);
    } catch (e) {
      setState({ busy: false, saved: false, error: e?.message || "Failed to save" });
    }
  };
  return [state, run];
}

export default function SchoolDetailPage({ slug }) {
  const router = useRouter();
  const [detail, setDetail] = useState(null);
  const [error, setError] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [tab, setTab] = useState("overview");

  const [profile, setProfile] = useState({});
  const [sub, setSub] = useState({});
  const [modules, setModules] = useState({});
  const [principalForm, setPrincipalForm] = useState({ name: "", contactEmail: "" });
  const [showPw, setShowPw] = useState(false);

  const [profileState, saveProfile] = useSaver();
  const [planState, savePlan] = useSaver();
  const [principalState, savePrincipal] = useSaver();

  const [creds, setCreds] = useState(null);
  const [dialog, setDialog] = useState(null); // "suspend" | "activate" | "delete" | "reset"
  const [reason, setReason] = useState("");

  const hydrate = useCallback((d) => {
    setDetail(d);
    const s = d.school;
    setProfile({
      schoolName: s.schoolName || "", institutionType: s.institutionType || "SCHOOL", phone: s.phone || "", website: s.website || "",
      address: s.address || "", city: s.city || "", state: s.state || "", country: s.country || "", adminNotes: s.adminNotes || "",
    });
    setSub({
      plan: s.subscription?.plan || "TRIAL",
      validUntil: toDateInput(s.subscription?.validUntil),
      maxStudents: s.subscription?.maxStudents ?? 0,
      maxTeachers: s.subscription?.maxTeachers ?? 0,
    });
    setModules(s.modules || {});
    setPrincipalForm({ name: d.principal?.name || "", contactEmail: d.principal?.contactEmail || "" });
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await api.getAdminSchool(slug);
      hydrate(res.data);
      setError(null);
    } catch (e) {
      setError(e?.message || "Failed to load institution");
    }
  }, [slug, hydrate]);

  useEffect(() => {
    load();
    api.getAdminCatalog().then((r) => setCatalog(r.data)).catch(() => {});
  }, [load]);

  if (error) {
    return (
      <PageWrapper className="max-w-4xl mx-auto space-y-4">
        <Link href="/dashboard/admin/schools" className="inline-flex items-center gap-1.5 text-sm text-primary"><ArrowLeft size={14} /> Back</Link>
        <p className="text-sm text-rose-600">{error}</p>
      </PageWrapper>
    );
  }
  if (!detail) {
    return (
      <PageWrapper className="max-w-5xl mx-auto space-y-4">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-72 w-full" />
      </PageWrapper>
    );
  }

  const { school, principal, counts, activity } = detail;

  const doSaveProfile = () =>
    saveProfile(async () => {
      const res = await api.updateAdminSchool(slug, profile);
      setDetail((d) => ({ ...d, school: res.data.school }));
    });
  const doSavePlan = () =>
    savePlan(async () => {
      const res = await api.updateAdminSchool(slug, {
        subscription: {
          plan: sub.plan,
          validUntil: sub.validUntil || null,
          maxStudents: Number(sub.maxStudents) || 0,
          maxTeachers: Number(sub.maxTeachers) || 0,
        },
        modules,
      });
      setDetail((d) => ({ ...d, school: res.data.school }));
    });
  const doSavePrincipal = () =>
    savePrincipal(async () => {
      await api.updateAdminPrincipal(slug, principalForm);
      await load();
    });

  const setStatus = async (active) => {
    await api.setAdminSchoolStatus(slug, { active, reason: active ? undefined : reason || undefined });
    setReason("");
    await load();
  };
  const doReset = async () => {
    const res = await api.resetAdminPrincipalPassword(slug);
    setCreds({ loginId: res.data.loginId, password: res.data.temporaryPassword });
    await load();
  };
  const doDelete = async (typed) => {
    await api.deleteAdminSchool(slug, { confirmCode: typed });
    router.replace("/dashboard/admin/schools");
  };

  const stats = [
    { label: "Students", value: counts.students, icon: GraduationCap, limit: school.subscription?.maxStudents },
    { label: "Teachers", value: counts.teachers, icon: Users, limit: school.subscription?.maxTeachers },
    { label: "Staff", value: counts.staff, icon: UserCog },
    { label: "Sections", value: counts.sections, icon: Layers },
  ];

  return (
    <PageWrapper className="max-w-5xl mx-auto space-y-6">
      <Link href="/dashboard/admin/schools" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:gap-2 transition-all">
        <ArrowLeft size={14} /> All institutions
      </Link>

      <AdminPageHeader
        title={school.schoolName}
        description={`${INSTITUTION_LABELS[school.institutionType] || "School"} · ${school.schoolCode} · ${school.emailDomain}`}
        actions={<SchoolStateBadge state={school.state} />}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="report-card p-4 shadow-sm flex items-center gap-3">
            <span className="stat-icon-box stat-icon-violet"><s.icon size={18} /></span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{s.label}</p>
              <p className="text-xl font-mono font-semibold text-foreground">
                {fmtNumber(s.value)}
                {s.limit ? <span className="text-xs text-slate-400 font-normal"> / {fmtNumber(s.limit)}</span> : null}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Tabs value={tab} onValueChange={setTab} className="space-y-5">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="principal">Principal</TabsTrigger>
          <TabsTrigger value="plan">Plan &amp; modules</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="danger">Danger zone</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Section title="Details" description="Public profile of the institution.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Name" className="sm:col-span-2"><Input value={profile.schoolName} onChange={(e) => setProfile({ ...profile, schoolName: e.target.value })} /></Field>
              <Field label="Type">
                <NativeSelect value={profile.institutionType} onChange={(e) => setProfile({ ...profile, institutionType: e.target.value })}>
                  {(catalog?.institutionTypes || Object.keys(INSTITUTION_LABELS)).map((t) => <option key={t} value={t}>{INSTITUTION_LABELS[t] || t}</option>)}
                </NativeSelect>
              </Field>
              <Field label="Phone"><Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></Field>
              <Field label="Website" className="sm:col-span-2"><Input value={profile.website} onChange={(e) => setProfile({ ...profile, website: e.target.value })} /></Field>
              <Field label="City"><Input value={profile.city} onChange={(e) => setProfile({ ...profile, city: e.target.value })} /></Field>
              <Field label="State"><Input value={profile.state} onChange={(e) => setProfile({ ...profile, state: e.target.value })} /></Field>
              <Field label="Country"><Input value={profile.country} onChange={(e) => setProfile({ ...profile, country: e.target.value })} /></Field>
              <Field label="Address"><Input value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} /></Field>
              <Field label="Internal notes" hint="Only visible to platform admins." className="sm:col-span-2">
                <Textarea rows={3} value={profile.adminNotes} onChange={(e) => setProfile({ ...profile, adminNotes: e.target.value })} />
              </Field>
            </div>
            <SaveBar {...profileState} onSave={doSaveProfile} />
          </Section>

          <Section title="Summary">
            <div>
              <InfoRow label="Status" value={<SchoolStateBadge state={school.state} />} />
              <InfoRow label="Plan" value={school.subscription?.plan} />
              <InfoRow label="Valid until" value={school.subscription?.validUntil ? fmtDate(school.subscription.validUntil) : "No expiry"} />
              <InfoRow label="School code" value={school.schoolCode} mono />
              <InfoRow label="Email domain" value={school.emailDomain} mono />
              <InfoRow label="Created" value={fmtDate(school.createdAt, true)} />
              {school.suspendedReason ? <InfoRow label="Suspension reason" value={school.suspendedReason} /> : null}
            </div>
          </Section>
        </TabsContent>

        <TabsContent value="principal" className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Section title="Principal account" description="The institution's top-level administrator.">
            {principal ? (
              <>
                <div>
                  <InfoRow label="Status" value={<ActiveBadge active={principal.isActive} />} />
                  <InfoRow label="Login ID" value={principal.loginId} mono />
                  <InfoRow label="Last login" value={principal.lastLogin ? fmtDate(principal.lastLogin, true) : "Never"} />
                  <div className="flex items-center justify-between gap-3 py-2">
                    <span className="text-xs text-slate-500">Password</span>
                    {principal.temporaryPassword ? (
                      <span className="inline-flex items-center gap-2 font-mono text-sm">
                        {showPw ? principal.temporaryPassword : "••••••••••••"}
                        <button type="button" onClick={() => setShowPw((v) => !v)} className="text-slate-400 hover:text-indigo-600" aria-label="Toggle password visibility">
                          {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Set by the principal</span>
                    )}
                  </div>
                </div>
                <Button variant="outline" onClick={() => setDialog("reset")}>
                  <KeyRound size={15} /> Reset password
                </Button>
              </>
            ) : (
              <p className="text-sm text-slate-400">Principal account not found.</p>
            )}
          </Section>

          <Section title="Contact details">
            <Field label="Full name"><Input value={principalForm.name} onChange={(e) => setPrincipalForm({ ...principalForm, name: e.target.value })} /></Field>
            <Field label="Contact email"><Input type="email" value={principalForm.contactEmail} onChange={(e) => setPrincipalForm({ ...principalForm, contactEmail: e.target.value })} /></Field>
            <SaveBar {...principalState} onSave={doSavePrincipal} />
          </Section>
        </TabsContent>

        <TabsContent value="plan" className="space-y-5">
          <Section title="Plan & limits" description="Limits are enforced when the institution creates accounts.">
            <SubscriptionFields value={sub} onChange={setSub} plans={catalog?.plans} />
          </Section>
          <Section title="Modules" description="Switch features on or off for this institution. Disabled modules disappear from their menus and their API is blocked.">
            <ModuleToggleGrid value={modules} onChange={setModules} catalog={catalog?.modules} />
          </Section>
          <SaveBar {...planState} onSave={doSavePlan} label="Save plan & modules" />
        </TabsContent>

        <TabsContent value="activity">
          <Section title="Recent activity" description="Admin actions taken on this institution.">
            {activity.length === 0 ? (
              <p className="text-sm text-slate-400 py-6 text-center">No activity yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {activity.map((a) => (
                  <li key={a._id} className="flex items-center justify-between gap-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{AUDIT_LABELS[a.action] || a.action}</p>
                      <p className="text-xs text-slate-400">{a.actorName}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">{fmtDate(a.createdAt, true)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </TabsContent>

        <TabsContent value="danger" className="space-y-5">
          <Section
            title={school.isActive ? "Suspend institution" : "Re-activate institution"}
            description={school.isActive
              ? "Everyone in this institution is signed out immediately and cannot log in until it is re-activated. No data is lost."
              : "Restore access for everyone in this institution."}
          >
            {school.isActive ? (
              <Button variant="outline" onClick={() => setDialog("suspend")} className="border-amber-300 text-amber-700 hover:bg-amber-50">
                <PauseCircle size={16} /> Suspend
              </Button>
            ) : (
              <Button onClick={() => setDialog("activate")}><PlayCircle size={16} /> Re-activate</Button>
            )}
          </Section>

          <Section
            title="Delete institution"
            description="Permanently removes the institution and ALL of its data (users, students, attendance, exams…). This cannot be undone. The institution must be suspended first."
            className="border-rose-200 dark:border-rose-500/30"
          >
            <Button variant="destructive" onClick={() => setDialog("delete")} disabled={school.isActive}>
              <Trash2 size={16} /> Delete permanently
            </Button>
            {school.isActive ? <p className="text-[11px] text-slate-400">Suspend the institution to enable deletion.</p> : null}
          </Section>
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={dialog === "suspend"}
        onClose={() => setDialog(null)}
        onConfirm={() => setStatus(false)}
        title="Suspend this institution?"
        description="All users will be signed out and blocked from logging in."
        confirmLabel="Suspend"
        destructive
      >
        <Field label="Reason (internal)"><Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Payment overdue" /></Field>
      </ConfirmDialog>
      <ConfirmDialog open={dialog === "activate"} onClose={() => setDialog(null)} onConfirm={() => setStatus(true)} title="Re-activate this institution?" confirmLabel="Re-activate" />
      <ConfirmDialog
        open={dialog === "reset"}
        onClose={() => setDialog(null)}
        onConfirm={doReset}
        title="Reset principal password?"
        description="A new temporary password is issued and the principal is signed out everywhere."
        confirmLabel="Reset password"
      />
      <ConfirmDialog
        open={dialog === "delete"}
        onClose={() => setDialog(null)}
        onConfirm={doDelete}
        title="Delete institution permanently?"
        description={`All data of ${school.schoolName} will be erased.`}
        confirmLabel="Delete forever"
        destructive
        requireText={school.schoolCode}
        requireLabel="Type the school code"
      />
      <CredentialsDialog
        open={!!creds}
        onClose={() => setCreds(null)}
        title="New temporary password"
        subtitle={school.schoolName}
        loginId={creds?.loginId}
        password={creds?.password}
      />
    </PageWrapper>
  );
}
