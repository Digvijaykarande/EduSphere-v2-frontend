"use client";

import RoleGuard from "@/components/common/RoleGuard";
import AuditPage from "@/components/pages/dashboard/admin/AuditPage";

export default function Page() {
  return (
    <RoleGuard allowedRoles={["super_admin"]}>
      <AuditPage />
    </RoleGuard>
  );
}
