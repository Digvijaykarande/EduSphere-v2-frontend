"use client";

import RoleGuard from "@/components/common/RoleGuard";
import AdminsPage from "@/components/pages/dashboard/admin/AdminsPage";

export default function Page() {
  return (
    <RoleGuard allowedRoles={["super_admin"]}>
      <AdminsPage />
    </RoleGuard>
  );
}
