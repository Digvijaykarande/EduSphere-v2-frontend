"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { api, ApiError } from "@/lib/api";

import ProfileHeader from "@/components/pages/dashboard/profile/ProfileHeader";
import ProfileIdentity from "@/components/pages/dashboard/profile/ProfileIdentity";
import PersonalInfo from "@/components/pages/dashboard/profile/PersonalInfo";
import ProfessionalDetails from "@/components/pages/dashboard/profile/ProfessionalDetails";
import ProfileSecurity from "@/components/pages/dashboard/profile/ProfileSecurity";
import PasswordModal from "@/components/pages/dashboard/profile/PasswordModal";

import { ROLE_META } from "@/components/pages/dashboard/profile/profile.utils";

// Backend roles are UPPERCASE; the badge meta is keyed by display label.
const ROLE_KEY_MAP = {
  SUPER_ADMIN: "Super Admin",
  SCHOOL: "Principal",
  TEACHER: "Teacher",
  STAFF: "Staff",
  STUDENT: "Student",
};

export default function ProfilePage() {
  const authUser = useAuthStore((state) => state.user);

  // While the store is hydrating, render a lightweight placeholder. Middleware
  // guarantees the user is authed by the time we get here in production.
  // NOTE: all stateful hooks live in <ProfileContent> so they only ever run
  // with a valid user — calling them here (before this guard) would violate
  // the Rules of Hooks the moment the store hydrates from null → user.
  if (!authUser) {
    return (
      <div className="max-w-8xl mx-auto pb-16 pt-2">
        <p className="text-sm text-slate-500">Loading…</p>
      </div>
    );
  }

  return <ProfileContent authUser={authUser} />;
}

function ProfileContent({ authUser }) {
  const fileInputRef = useRef(null);
  const changePassword = useAuthStore((state) => state.changePassword);

  const role = ROLE_KEY_MAP[authUser.role] || "Principal";
  const meta = ROLE_META[role];

  // Everything on this page comes from the server - no placeholder data.
  const [profile, setProfile] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [form, setForm] = useState({
    fullName: authUser.name || "",
    email: authUser.contactEmail || authUser.email || "",
    phone: "",
    address: "",
    bio: "",
    department: "",
    reportingTo: "",
    qualification: "",
    experience: "",
  });

  const applyProfile = (p) => {
    setProfile(p);
    setForm({
      fullName: p.fullName || "",
      email: p.email || "",
      phone: p.phone || "",
      address: p.address || "",
      bio: p.bio || "",
      ...p.employment,
    });
  };

  useEffect(() => {
    let alive = true;
    api
      .getMyProfile()
      .then((res) => alive && applyProfile(res.data.profile))
      .catch((err) => alive && setLoadError(err instanceof ApiError ? err.message : "Could not load your profile."));
    return () => {
      alive = false;
    };
  }, []);

  const [saveState, setSaveState] = useState("idle");
  const [saveError, setSaveError] = useState("");
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [passwordError, setPasswordError] = useState("");
  const [showPw, setShowPw] = useState(false);

  function updateField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (file) setAvatarUrl(URL.createObjectURL(file));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaveError("");
    setSaveState("saving");
    try {
      const payload = {
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        bio: form.bio,
      };
      if (profile?.editableEmployment) {
        payload.department = form.department;
        payload.reportingTo = form.reportingTo;
        payload.qualification = form.qualification;
        payload.experience = form.experience;
      }
      const res = await api.updateMyProfile(payload);
      applyProfile(res.data.profile);
      // Keep the navbar / sidebar name in step.
      useAuthStore.setState((st) => ({ user: st.user ? { ...st.user, name: res.data.profile.fullName } : st.user }));
      setSaveState("saved");
      setTimeout(() => setSaveState("idle"), 2500);
    } catch (err) {
      setSaveState("idle");
      setSaveError(err instanceof ApiError ? err.message : "Could not save your profile.");
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPasswordError("");

    if (!passwordForm.current || !passwordForm.next || !passwordForm.confirm) {
      setPasswordError("Please fill in all fields.");
      return;
    }
    if (passwordForm.next.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    const result = await changePassword(passwordForm.current, passwordForm.next);

    if (!result.success) {
      setPasswordError(result.error || "Failed to update password.");
      return;
    }

    setPasswordForm({ current: "", next: "", confirm: "" });
    setPasswordError("");
    setPasswordOpen(false);
  }

  return (
    <div className="max-w-8xl mx-auto space-y-8 pb-16 pt-2">
      <ProfileHeader saveState={saveState} handleSave={handleSave} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Avatar Banner Card & Read-only Meta Data */}
        <div className="lg:col-span-1 space-y-4">
          <ProfileIdentity
            form={form}
            role={role}
            meta={meta}
            avatarUrl={avatarUrl}
            fileInputRef={fileInputRef}
            handleAvatarChange={handleAvatarChange}
          />

          <ProfessionalDetails
            seed={{
              stats: profile?.stats || [],
              chips: {
                ...(profile?.chips || {}),
                "Extra Authorities": (profile?.permissions || []).map((p) => p.label),
              },
            }}
            editable={!!profile?.editableEmployment}
          />

          <ProfileSecurity setPasswordOpen={setPasswordOpen} />
        </div>

        {/* Right Side: Primary Configuration Fields */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/60 dark:border-slate-800/80 overflow-hidden">
            <PersonalInfo form={form} updateField={updateField} showEmployment={!!profile?.editableEmployment} />
            <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 dark:border-slate-800 px-6 sm:px-8 py-4">
              <button
                type="submit"
                disabled={saveState === "saving" || (!profile && !loadError)}
                className="btn-pill-primary !px-6 !py-2.5 text-sm gap-2 justify-center disabled:opacity-60"
              >
                {saveState === "saving" ? "Saving…" : saveState === "saved" ? "Saved Successfully" : "Save Changes"}
              </button>
              {saveError ? <span className="text-xs text-rose-500">{saveError}</span> : null}
              {loadError ? <span className="text-xs text-rose-500">{loadError}</span> : null}
            </div>
          </form>
        </div>
      </div>

      <PasswordModal
        passwordOpen={passwordOpen}
        setPasswordOpen={setPasswordOpen}
        passwordForm={passwordForm}
        setPasswordForm={setPasswordForm}
        passwordError={passwordError}
        showPw={showPw}
        setShowPw={setShowPw}
        handlePasswordSubmit={handlePasswordSubmit}
      />
    </div>
  );
}
