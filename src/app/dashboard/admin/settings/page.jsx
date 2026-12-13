"use client";

import RoleGuard from "@/components/common/RoleGuard";
import SettingsPage from "@/components/pages/dashboard/admin/SettingsPage";

export default function Page() {
  return (
    <RoleGuard allowedRoles={["super_admin"]}>
      <SettingsPage />
    </RoleGuard>
  );
}
