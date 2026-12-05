import SchoolOnly from "@/components/pages/dashboard/teacher-feedback/SchoolOnly";
import TeacherFeedbackAdmin from "@/components/pages/dashboard/teacher-feedback/TeacherFeedbackAdmin";

export const metadata = {
  title: "Teacher Feedback — EduSphere",
};

export default function Page() {
  return (
    <SchoolOnly>
      <TeacherFeedbackAdmin />
    </SchoolOnly>
  );
}
