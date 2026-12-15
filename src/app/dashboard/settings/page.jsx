"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/store/use-theme-store";
import { useAuthStore } from "@/store/authStore";
import { Switch } from "@/components/ui/switch";
import GeneralInformationSection from "@/components/pages/dashboard/settings/GeneralInformationSection";

/** Settings: the institution profile (principal) and display preferences (everyone). */
export default function SettingsPage() {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);
  const role = useAuthStore((s) => s.user?.role);
  const dark = theme === "dark";

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground font-display tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your institution profile and preferences.</p>
      </div>

      {role === "SCHOOL" ? <GeneralInformationSection /> : null}

      <div className="report-card p-6 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="stat-icon-box stat-icon-violet !h-10 !w-10">{dark ? <Moon size={18} /> : <Sun size={18} />}</span>
          <div>
            <p className="text-sm font-semibold text-foreground">Dark mode</p>
            <p className="text-xs text-slate-400">Use a darker colour scheme on this device.</p>
          </div>
        </div>
        <Switch checked={dark} onCheckedChange={(v) => setTheme(v ? "dark" : "light")} aria-label="Toggle dark mode" />
      </div>
    </div>
  );
}
