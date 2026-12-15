import { Suspense } from "react";
import AddTeacherPage from "@/components/pages/dashboard/AddTeacher/AddTeacherPage";
import RoleGuard from "@/components/common/RoleGuard";

export const metadata = {
  title: "Accounts — EduSphere",
};

export default function Page() {
  return (
    <RoleGuard allowedRoles={["school", "teacher"]} permission="MANAGE_ACCOUNTS">
      <Suspense fallback={null}>
        <AddTeacherPage />
      </Suspense>
    </RoleGuard>
  );
}
