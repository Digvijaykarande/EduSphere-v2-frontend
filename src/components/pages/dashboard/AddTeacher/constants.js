// src/components/pages/dashboard/AddTeacher/constants.js

export const GENDER_OPTIONS = ["Male", "Female", "Other"];

export const SUBJECT_OPTIONS = [
  "Mathematics",
  "Science",
  "English",
  "Social Studies",
  "Hindi",
  "Marathi",
  "Computer Science",
  "Physics",
  "Chemistry",
  "Biology",
  "History",
  "Geography",
  "Economics",
  "Physical Education",
];

export const QUALIFICATION_OPTIONS = [
  "B.Ed",
  "M.Ed",
  "B.Sc, B.Ed",
  "M.Sc",
  "M.A.",
  "Ph.D",
  "NET/SET Qualified",
];

/**
 * Extra authorities a principal can delegate. Keys must match the backend
 * PERMISSIONS (src/models/constants.js).
 */
export const PERMISSION_OPTIONS = [
  {
    key: "MANAGE_ACCOUNTS",
    label: "Manage accounts",
    description: "Create & edit student, teacher and staff accounts, view and reset passwords (cannot delete).",
  },
  {
    key: "MANAGE_ACADEMICS",
    label: "Plan academics",
    description: "Create classes & sections, wings, allocate teachers and build timetables.",
  },
  {
    key: "MANAGE_EVENTS",
    label: "Manage events",
    description: "Create, edit and delete events on the institution calendar.",
  },
];

/**
 * Non-teaching staff sub-roles. Value must match backend STAFF_TYPES
 * (src/models/constants.js) exactly.
 */
export const STAFF_TYPE_OPTIONS = [
  { value: "LAB_ASSISTANT", label: "Lab Assistant" },
  { value: "LIBRARIAN", label: "Librarian" },
  { value: "CASHIER", label: "Cashier" },
  { value: "ACCOUNTANT", label: "Accountant" },
  { value: "RECEPTIONIST", label: "Receptionist" },
  { value: "OFFICE_CLERK", label: "Office Clerk" },
  { value: "OTHER", label: "Other Staff" },
];

export const STAFF_DEPARTMENT_OPTIONS = [
  "Library",
  "Science Lab",
  "Computer Lab",
  "Accounts / Finance",
  "Front Office",
  "Administration",
  "Transport",
  "Other",
];

/**
 * The three account types the principal/teacher can create from this page.
 * `key` drives which form renders; `roleValue` is the backend User.role.
 */
export const ACCOUNT_TYPES = [
  { key: "teacher", label: "Teacher", roleValue: "TEACHER" },
  { key: "student", label: "Student", roleValue: "STUDENT" },
  { key: "staff", label: "Staff", roleValue: "STAFF" },
];
