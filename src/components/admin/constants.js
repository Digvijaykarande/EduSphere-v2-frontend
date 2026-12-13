export const INSTITUTION_LABELS = {
  SCHOOL: "School",
  COLLEGE: "College",
  UNIVERSITY: "University",
  COACHING: "Coaching / Institute",
  OTHER: "Other",
};

export const PLAN_LABELS = {
  TRIAL: "Trial",
  FREE: "Free",
  BASIC: "Basic",
  STANDARD: "Standard",
  PREMIUM: "Premium",
  ENTERPRISE: "Enterprise",
};

export const ROLE_LABELS = {
  SUPER_ADMIN: "Platform Admin",
  SCHOOL: "Principal",
  TEACHER: "Teacher",
  STUDENT: "Student",
  STAFF: "Staff",
};

// Fallback if /admin/catalog has not loaded yet.
export const MODULE_FALLBACK = [
  { key: "attendance", label: "Attendance", description: "Daily attendance marking and reports" },
  { key: "leave", label: "Leave Management", description: "Leave requests and approvals" },
  { key: "assignments", label: "Assignments", description: "Homework, submissions and grading" },
  { key: "exams", label: "Exams & Results", description: "Exam scheduling, marks and gradebook" },
  { key: "academics", label: "Academics", description: "Timetable, syllabus, study material, diary" },
  { key: "events", label: "Events & Calendar", description: "Institution calendar and events" },
  { key: "classPerformance", label: "Class Performance", description: "Points, leaderboards and requests" },
  { key: "teacherFeedback", label: "Teacher Feedback", description: "Student feedback about teachers" },
];

export const fmtDate = (d, withTime = false) => {
  if (!d) return "—";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
};

export const fmtNumber = (n) => new Intl.NumberFormat("en-IN").format(Number(n) || 0);

export const toDateInput = (d) => {
  if (!d) return "";
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
};

export const AUDIT_LABELS = {
  "school.create": "Created institution",
  "school.update": "Updated institution",
  "school.suspend": "Suspended institution",
  "school.activate": "Re-activated institution",
  "school.delete": "Deleted institution",
  "principal.reset_password": "Reset principal password",
  "principal.update": "Updated principal",
  "user.activate": "Activated user",
  "user.deactivate": "Deactivated user",
  "user.reset_password": "Reset user password",
  "admin.create": "Created platform admin",
  "settings.update": "Changed platform settings",
};
