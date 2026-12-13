"use client";

import RoleGuard from "@/components/common/RoleGuard";
import UsersPage from "@/components/pages/dashboard/admin/UsersPage";

export default function Page() {
  return (
    <RoleGuard allowedRoles={["super_admin"]}>
      <UsersPage />
    </RoleGuard>
  );
}
