"use client";

import RoleGuard from "@/components/common/RoleGuard";
import SchoolsPage from "@/components/pages/dashboard/admin/SchoolsPage";

export default function Page() {
  return (
    <RoleGuard allowedRoles={["super_admin"]}>
      <SchoolsPage />
    </RoleGuard>
  );
}
