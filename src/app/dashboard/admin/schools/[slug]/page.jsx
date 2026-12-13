"use client";

import { use } from "react";
import RoleGuard from "@/components/common/RoleGuard";
import SchoolDetailPage from "@/components/pages/dashboard/admin/SchoolDetailPage";

export default function Page({ params }) {
  const { slug } = use(params);
  return (
    <RoleGuard allowedRoles={["super_admin"]}>
      <SchoolDetailPage slug={slug} />
    </RoleGuard>
  );
}
