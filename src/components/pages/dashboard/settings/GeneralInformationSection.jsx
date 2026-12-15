"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Loader2, Save, Building2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Institution profile: loaded from and saved to the server. */
export default function GeneralInformationSection() {
  const user = useAuthStore((s) => s.user);
  const fileRef = useRef(null);
  const [school, setSchool] = useState(null);
  const [form, setForm] = useState({ schoolName: "", phone: "", address: "", logo: "" });
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    let alive = true;
    api
      .getSchoolProfile()
      .then((res) => {
        if (!alive) return;
        const s = res.data.school;
        setSchool(s);
        setForm({ schoolName: s.schoolName || "", phone: s.phone || "", address: s.address || "", logo: s.logo || "" });
      })
      .catch((err) => alive && setLoadError(err instanceof ApiError ? err.message : "Could not load institution details."));
    return () => {
      alive = false;
    };
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      const res = await api.updateSchoolProfile({
        schoolName: form.schoolName,
        phone: form.phone,
        address: form.address,
        logo: form.logo,
      });
      const s = res.data.school;
      setSchool(s);
      useAuthStore.setState((st) => ({
        user: st.user ? { ...st.user, school: { ...(st.user.school || {}), name: s.schoolName, schoolName: s.schoolName } } : st.user,
      }));
      setMessage({ type: "ok", text: "Saved." });
    } catch (err) {
      setMessage({ type: "err", text: err instanceof ApiError ? err.message : "Could not save." });
    } finally {
      setSaving(false);
    }
  };

  const onLogo = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    setMessage({ type: "", text: "" });
    try {
      const res = await api.uploadFiles([file], "logo");
      const url = res.data?.attachments?.[0]?.url;
      if (!url) throw new Error("Upload did not return a file URL.");
      setForm((f) => ({ ...f, logo: url }));
    } catch (err) {
      setMessage({ type: "err", text: err?.message || "Logo upload failed." });
    } finally {
      setUploading(false);
    }
  };

  if (loadError) return <p className="text-sm text-rose-500">{loadError}</p>;
  if (!school) return <div className="flex justify-center py-10"><Loader2 className="animate-spin text-primary" /></div>;

  return (
    <form onSubmit={save} className="report-card p-6 shadow-sm space-y-6">
      <div>
        <h3 className="text-base font-display font-semibold text-foreground">General information</h3>
        <p className="text-xs text-slate-400 mt-0.5">How your institution appears across the platform.</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
          {form.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.logo} alt="Institution logo" className="h-full w-full object-cover" />
          ) : (
            <Building2 className="text-slate-300" size={28} />
          )}
        </div>
        <div className="space-y-1.5">
          <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={onLogo} />
          <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />} {form.logo ? "Change logo" : "Upload logo"}
          </Button>
          {form.logo ? (
            <button type="button" onClick={() => setForm((f) => ({ ...f, logo: "" }))} className="block text-[11px] text-slate-400 hover:text-rose-500">
              Remove
            </button>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="st-name">Institution name</Label>
          <Input id="st-name" value={form.schoolName} onChange={set("schoolName")} minLength={3} maxLength={120} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="st-code">Institution code</Label>
          <Input id="st-code" value={school.schoolCode} disabled className="font-mono" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="st-domain">Email domain</Label>
          <Input id="st-domain" value={school.emailDomain} disabled className="font-mono" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="st-email">Contact e-mail</Label>
          <Input id="st-email" value={user?.contactEmail || user?.email || ""} disabled />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="st-phone">Phone</Label>
          <Input id="st-phone" value={form.phone} onChange={set("phone")} maxLength={20} placeholder="e.g. +91 98765 43210" />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="st-address">Address</Label>
          <Input id="st-address" value={form.address} onChange={set("address")} maxLength={300} placeholder="Street, city, state" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save changes
        </Button>
        {message.text ? (
          <span className={`text-xs ${message.type === "ok" ? "text-emerald-600" : "text-rose-500"}`}>{message.text}</span>
        ) : null}
      </div>
      <p className="text-[11px] text-slate-400">The institution code and e-mail domain are set by the platform administrator.</p>
    </form>
  );
}
