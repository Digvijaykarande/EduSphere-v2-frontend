"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { NativeSelect } from "@/components/ui/native-select";
import Field from "@/components/admin/Field";
import ModuleToggleGrid from "@/components/admin/ModuleToggleGrid";
import SubscriptionFields from "@/components/admin/SubscriptionFields";
import { INSTITUTION_LABELS } from "@/components/admin/constants";
import { api } from "@/lib/api";

const emptyForm = () => ({
  schoolName: "",
  emailDomain: "",
  institutionType: "SCHOOL",
  phone: "",
  website: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  adminNotes: "",
  principalName: "",
  principalEmail: "",
});

/**
 * Onboard a new institution + its principal. Defaults (modules, plan, trial)
 * come from the platform settings; everything can be tuned right here.
 */
export default function CreateSchoolModal({ open, onClose, onCreated, catalog, defaults }) {
  const [form, setForm] = useState(emptyForm());
  const [modules, setModules] = useState({});
  const [sub, setSub] = useState({ plan: "TRIAL", validUntil: "", maxStudents: 0, maxTeachers: 0 });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open) return;
    setForm(emptyForm());
    setError(null);
    setModules(defaults?.defaultModules || {});
    const d = defaults?.defaultSubscription || {};
    const until = d.plan === "TRIAL" && d.trialDays > 0 ? new Date(Date.now() + d.trialDays * 86400000).toISOString().slice(0, 10) : "";
    setSub({ plan: d.plan || "TRIAL", validUntil: until, maxStudents: d.maxStudents || 0, maxTeachers: d.maxTeachers || 0 });
  }, [open, defaults]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // Live preview of the auto-generated short code (TYPE-INITIALS-SEQ).
  const [codePreview, setCodePreview] = useState("");
  useEffect(() => {
    if (!open || form.schoolName.trim().length < 3) {
      setCodePreview("");
      return undefined;
    }
    const t = setTimeout(() => {
      api
        .previewAdminSchoolCode({ name: form.schoolName, type: form.institutionType })
        .then((r) => setCodePreview(r.data.code))
        .catch(() => setCodePreview(""));
    }, 350);
    return () => clearTimeout(t);
  }, [open, form.schoolName, form.institutionType]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await api.createAdminSchool({
        schoolName: form.schoolName,
        emailDomain: form.emailDomain,
        institutionType: form.institutionType,
        phone: form.phone || undefined,
        website: form.website || undefined,
        address: form.address || undefined,
        city: form.city || undefined,
        state: form.state || undefined,
        country: form.country || undefined,
        adminNotes: form.adminNotes || undefined,
        subscription: {
          plan: sub.plan,
          validUntil: sub.validUntil || null,
          maxStudents: Number(sub.maxStudents) || 0,
          maxTeachers: Number(sub.maxTeachers) || 0,
        },
        modules,
        principal: { name: form.principalName, contactEmail: form.principalEmail },
      });
      onCreated?.(res.data);
    } catch (err) {
      setError(err?.message || "Could not create the institution");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal isOpen={open} onClose={busy ? undefined : onClose} closeOnOutsideClick={false}>
      <ModalContent maxWidth="max-w-3xl">
        <ModalHeader>
          <ModalTitle>Add institution</ModalTitle>
          <ModalDescription>
            Creates the institution and its principal account. Login credentials are generated automatically.
          </ModalDescription>
        </ModalHeader>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <ModalBody className="space-y-6">
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Institution</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Name" required className="sm:col-span-2">
                  <Input value={form.schoolName} onChange={set("schoolName")} placeholder="Greenwood High School" required minLength={3} />
                </Field>
                <Field label="Type">
                  <NativeSelect value={form.institutionType} onChange={set("institutionType")}>
                    {(catalog?.institutionTypes || Object.keys(INSTITUTION_LABELS)).map((t) => (
                      <option key={t} value={t}>{INSTITUTION_LABELS[t] || t}</option>
                    ))}
                  </NativeSelect>
                </Field>
                <Field label="Short code" hint="Generated automatically: TYPE-INITIALS-NUMBER. Used for staff IDs and as the delete-confirmation word.">
                  <Input value={codePreview || "Auto-generated"} readOnly disabled className="font-mono" />
                </Field>
                <Field label="Email domain" required hint="Used for login IDs, e.g. greenwood.edu" className="sm:col-span-2">
                  <Input value={form.emailDomain} onChange={set("emailDomain")} placeholder="greenwood.edu" required />
                </Field>
                <Field label="Phone"><Input value={form.phone} onChange={set("phone")} /></Field>
                <Field label="Website"><Input value={form.website} onChange={set("website")} placeholder="https://" /></Field>
                <Field label="City"><Input value={form.city} onChange={set("city")} /></Field>
                <Field label="State"><Input value={form.state} onChange={set("state")} /></Field>
                <Field label="Country"><Input value={form.country} onChange={set("country")} /></Field>
                <Field label="Address" className="sm:col-span-2"><Input value={form.address} onChange={set("address")} /></Field>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Principal</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full name" required><Input value={form.principalName} onChange={set("principalName")} required minLength={2} /></Field>
                <Field label="Contact email" required hint="Credentials are e-mailed here">
                  <Input type="email" value={form.principalEmail} onChange={set("principalEmail")} required />
                </Field>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Plan &amp; limits</h3>
              <SubscriptionFields value={sub} onChange={setSub} plans={catalog?.plans} />
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Enabled modules</h3>
              <ModuleToggleGrid value={modules} onChange={setModules} catalog={catalog?.modules} />
            </section>

            <Field label="Internal notes" hint="Only visible to platform admins.">
              <Textarea value={form.adminNotes} onChange={set("adminNotes")} rows={2} maxLength={1000} />
            </Field>

            {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          </ModalBody>

          <ModalFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={busy}>Cancel</Button>
            <Button type="submit" disabled={busy}>
              {busy ? <Loader2 size={15} className="animate-spin" /> : null}
              Create institution
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
