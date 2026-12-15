module.exports = [
"[project]/src/lib/api.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "api",
    ()=>api
]);
const API_BASE_URL = (("TURBOPACK compile-time value", "http://localhost:5000") || "https://edusphere-v2-backend.onrender.com").replace(/\/+$/, "");
class ApiError extends Error {
    constructor(message, status, data){
        super(message);
        this.name = "ApiError";
        this.status = status; // 0 = network/connection error
        this.data = data; // raw parsed body, useful for field-level errors
    }
}
// Single-flight token refresh: when several requests hit an expired access
// token at once they must share ONE refresh call. The backend rotates refresh
// tokens and treats reuse as theft, so parallel refreshes would log the user out.
let refreshInFlight = null;
function refreshOnce() {
    if (!refreshInFlight) {
        refreshInFlight = api.refresh().finally(()=>{
            refreshInFlight = null;
        });
    }
    return refreshInFlight;
}
async function request(endpoint, { method = "GET", body, headers = {}, query } = {}) {
    let url = `${API_BASE_URL}${endpoint}`;
    if (query) {
        const usp = new URLSearchParams();
        for (const [k, v] of Object.entries(query)){
            if (v === undefined || v === null || v === "") continue;
            usp.set(k, String(v));
        }
        const qs = usp.toString();
        if (qs) url += `?${qs}`;
    }
    const config = {
        method,
        credentials: "include",
        headers: {
            Accept: "application/json",
            ...body !== undefined ? {
                "Content-Type": "application/json"
            } : {},
            ...headers
        }
    };
    if (body !== undefined) config.body = JSON.stringify(body);
    let response;
    try {
        response = await fetch(url, config);
    } catch  {
        throw new ApiError(`Can't reach the server. Is the backend running on ${API_BASE_URL}?`, 0, null);
    }
    // Some endpoints may return 204 / empty body.
    let text = await response.text();
    let resJson = null;
    if (text) {
        try {
            resJson = JSON.parse(text);
        } catch  {
            resJson = {
                message: text
            };
        }
    }
    if (!response.ok) {
        if (response.status === 401 && !endpoint.startsWith("/api/auth/")) {
            try {
                await refreshOnce();
                const retryRes = await fetch(url, config);
                const retryText = await retryRes.text();
                let retryJson = null;
                if (retryText) {
                    try {
                        retryJson = JSON.parse(retryText);
                    } catch  {
                        retryJson = {
                            message: retryText
                        };
                    }
                }
                if (retryRes.ok) {
                    return retryJson;
                }
                resJson = retryJson;
                response = retryRes;
            } catch  {
            // Refresh attempt failed; fall through to standard ApiError throw
            }
        }
        const message = resJson && (resJson.message || resJson.error) || `Request failed (${response.status})`;
        throw new ApiError(message, response.status, resJson);
    }
    return resJson;
}
async function uploadRequest(endpoint, files, { query } = {}) {
    let url = `${API_BASE_URL}${endpoint}`;
    if (query) {
        const usp = new URLSearchParams();
        for (const [k, v] of Object.entries(query)){
            if (v === undefined || v === null || v === "") continue;
            usp.set(k, String(v));
        }
        const qs = usp.toString();
        if (qs) url += `?${qs}`;
    }
    const formData = new FormData();
    for (const file of files)formData.append("files", file);
    let response;
    try {
        response = await fetch(url, {
            method: "POST",
            credentials: "include",
            headers: {
                Accept: "application/json"
            },
            body: formData
        });
    } catch  {
        throw new ApiError(`Can't reach the server. Is the backend running on ${API_BASE_URL}?`, 0, null);
    }
    const text = await response.text();
    let resJson = null;
    if (text) {
        try {
            resJson = JSON.parse(text);
        } catch  {
            resJson = {
                message: text
            };
        }
    }
    if (!response.ok) {
        const message = resJson && (resJson.message || resJson.error) || `Upload failed (${response.status})`;
        throw new ApiError(message, response.status, resJson);
    }
    return resJson;
}
const api = {
    health: ()=>request("/health"),
    // --- Auth ---
    registerSchool: (payload)=>request("/api/auth/register-school", {
            method: "POST",
            body: payload
        }),
    login: (payload)=>request("/api/auth/login", {
            method: "POST",
            body: payload
        }),
    me: ()=>request("/api/auth/me"),
    refresh: ()=>request("/api/auth/refresh", {
            method: "POST"
        }),
    logout: ()=>request("/api/auth/logout", {
            method: "POST"
        }),
    forgotPassword: (payload)=>request("/api/auth/forgot-password", {
            method: "POST",
            body: payload
        }),
    resetPassword: (payload)=>request("/api/auth/reset-password", {
            method: "POST",
            body: payload
        }),
    changePassword: (payload)=>request("/api/auth/change-password", {
            method: "POST",
            body: payload
        }),
    // The verify-email endpoint is GET ?id=&token=. The backend sets the auth
    // cookies on a successful verify and auto-signs the user in.
    verifyEmail: ({ id, token })=>request("/api/auth/verify-email", {
            query: {
                id,
                token
            }
        }),
    // --- School: Teachers ---
    createTeacher: (payload)=>request("/api/school/teachers", {
            method: "POST",
            body: payload
        }),
    getTeachers: (params)=>request("/api/school/teachers", {
            query: params || {}
        }),
    // Every teacher in the school (the list endpoint is paginated, max 100 per page).
    getAllTeachers: async ()=>{
        const out = [];
        for(let page = 1; page <= 50; page++){
            const res = await request("/api/school/teachers", {
                query: {
                    page,
                    limit: 100
                }
            });
            out.push(...res.data?.items || []);
            if (page >= (res.data?.totalPages || 1)) break;
        }
        return out;
    },
    // Every section in the school (paginated, max 100 per page).
    getAllSections: async ()=>{
        const out = [];
        for(let page = 1; page <= 50; page++){
            const res = await request("/api/school/sections", {
                query: {
                    page,
                    limit: 100
                }
            });
            out.push(...res.data?.sections || []);
            if (page >= (res.data?.pagination?.pages || 1)) break;
        }
        return out;
    },
    updateTeacher: (slug, patch)=>request(`/api/school/teachers/${slug}`, {
            method: "PATCH",
            body: patch
        }),
    deleteTeacher: (slug)=>request(`/api/school/teachers/${slug}`, {
            method: "DELETE"
        }),
    // --- School: Students ---
    createStudent: (payload)=>request("/api/school/students", {
            method: "POST",
            body: payload
        }),
    getStudents: (params)=>request("/api/school/students", {
            query: params || {}
        }),
    updateStudent: (slug, patch)=>request(`/api/school/students/${slug}`, {
            method: "PATCH",
            body: patch
        }),
    deleteStudent: (slug)=>request(`/api/school/students/${slug}`, {
            method: "DELETE"
        }),
    // --- School: Staff (non-teaching: lab assistant, librarian, cashier, etc.) ---
    createStaff: (payload)=>request("/api/school/staff", {
            method: "POST",
            body: payload
        }),
    getStaff: (params)=>request("/api/school/staff", {
            query: params || {}
        }),
    updateStaff: (slug, patch)=>request(`/api/school/staff/${slug}`, {
            method: "PATCH",
            body: patch
        }),
    deleteStaff: (slug)=>request(`/api/school/staff/${slug}`, {
            method: "DELETE"
        }),
    // --- School profile ---
    getSchoolProfile: ()=>request("/api/school/profile"),
    updateSchoolProfile: (patch)=>request("/api/school/profile", {
            method: "PATCH",
            body: patch
        }),
    // --- School: Events ---
    getEvents: (params)=>request("/api/school/events", {
            query: params || {}
        }),
    createEvent: (payload)=>request("/api/school/events", {
            method: "POST",
            body: payload
        }),
    updateEvent: (id, patch)=>request(`/api/school/events/${id}`, {
            method: "PATCH",
            body: patch
        }),
    deleteEvent: (id)=>request(`/api/school/events/${id}`, {
            method: "DELETE"
        }),
    // --- School: Sections (Class 10 - Section A, etc.) ---
    createSection: (payload)=>request("/api/school/sections", {
            method: "POST",
            body: payload
        }),
    getSections: (params)=>request("/api/school/sections", {
            query: params || {}
        }),
    getSection: (slug)=>request(`/api/school/sections/${slug}`),
    updateSection: (slug, patch)=>request(`/api/school/sections/${slug}`, {
            method: "PATCH",
            body: patch
        }),
    deleteSection: (slug)=>request(`/api/school/sections/${slug}`, {
            method: "DELETE"
        }),
    // --- School: Teacher-to-class-subject assignments ---
    // "Allocate Teacher to Class" form.
    createAssignment: (payload)=>request("/api/school/assignments", {
            method: "POST",
            body: payload
        }),
    getAssignments: (params)=>request("/api/school/assignments", {
            query: params || {}
        }),
    updateAssignment: (id, patch)=>request(`/api/school/assignments/${id}`, {
            method: "PATCH",
            body: patch
        }),
    deleteAssignment: (id)=>request(`/api/school/assignments/${id}`, {
            method: "DELETE"
        }),
    // --- School: Academic Structure wings ---
    createWing: (payload)=>request("/api/school/wings", {
            method: "POST",
            body: payload
        }),
    getWings: ()=>request("/api/school/wings"),
    updateWing: (slug, patch)=>request(`/api/school/wings/${slug}`, {
            method: "PATCH",
            body: patch
        }),
    deleteWing: (slug)=>request(`/api/school/wings/${slug}`, {
            method: "DELETE"
        }),
    reorderWings: (orderedIds)=>request("/api/school/wings/reorder", {
            method: "POST",
            body: {
                orderedIds
            }
        }),
    getTeacherTimetable: (teacherId)=>request(`/api/school/timetable/teacher/${teacherId}`),
    getSectionTimetable: (sectionId)=>request(`/api/school/timetable/section/${sectionId}`),
    upsertPrincipalTimetableSlot: (data)=>request(`/api/school/timetable/slots`, {
            method: "POST",
            body: data
        }),
    deletePrincipalTimetableSlot: (id)=>request(`/api/school/timetable/slots/${id}`, {
            method: "DELETE"
        }),
    // --- Teacher: self-service ---
    getMyAssignments: ()=>request("/api/teacher/my-assignments"),
    // Roster for one section (TEACHER of that section / SCHOOL). Returns
    // { data: { section, roster: [{ studentId, slug, name, rollNumber, ... }] } }.
    getSectionRoster: (sectionId)=>request(`/api/attendance/sections/${sectionId}/roster`),
    // --- Teacher: attendance marking ---
    getAttendanceRoster: (params)=>request("/api/teacher/attendance/roster", {
            query: params
        }),
    markAttendance: (payload)=>request("/api/teacher/attendance/mark", {
            method: "POST",
            body: payload
        }),
    // --- Attendance: shared reads (STUDENT self / TEACHER / SCHOOL) ---
    getMyAttendance: (params)=>request("/api/attendance/mine", {
            query: params || {}
        }),
    getStudentAttendanceHistory: (studentSlug, params)=>request(`/api/attendance/student/${studentSlug}`, {
            query: params || {}
        }),
    getMyTodaySummaries: ()=>request("/api/attendance/today-summaries"),
    // TODO(backend): not implemented yet. Expected response shape:
    //   { data: { week: [{ label: "Mon", present, absent }, ...] } }
    // Student's own Mon-Sat attendance breakdown for the current week.
    getMyAttendanceWeek: (params)=>request("/api/attendance/mine/week", {
            query: params || {}
        }),
    // TODO(backend): not implemented yet. Expected response shape:
    //   { data: { week: [{ label: "Mon", present, absent }, ...] } }
    // Teacher's Mon-Sat present/absent totals summed across their sections.
    getMyWeeklySummaries: (params)=>request("/api/attendance/today-summaries/week", {
            query: params || {}
        }),
    getSectionAttendanceSummary: (params)=>request("/api/attendance/section-summary", {
            query: params
        }),
    getSchoolAttendanceTrend: (params)=>request("/api/attendance/school-trend", {
            query: params || {}
        }),
    getSchoolStats: ()=>request("/api/attendance/school-stats"),
    // --- Leave requests ---
    applyForLeave: (payload)=>request("/api/leave", {
            method: "POST",
            body: payload
        }),
    getMyLeaves: ()=>request("/api/leave/mine"),
    getLeaveInbox: (params)=>request("/api/leave/inbox", {
            query: params || {}
        }),
    approveLeave: (slug, reviewerNote)=>request(`/api/leave/${slug}/approve`, {
            method: "PATCH",
            body: {
                reviewerNote: reviewerNote || ""
            }
        }),
    denyLeave: (slug, reviewerNote)=>request(`/api/leave/${slug}/deny`, {
            method: "PATCH",
            body: {
                reviewerNote: reviewerNote || ""
            }
        }),
    // --- File uploads (Cloudinary-backed) ---
    // purpose: "assignment" (default) or "submission" — routes to a different
    // Cloudinary folder server-side. Returns [{name, url, size, type}, ...].
    uploadFiles: (files, purpose = "assignment")=>uploadRequest("/api/uploads", files, {
            query: {
                purpose
            }
        }),
    // --- Homework / Assignments: Teacher ---
    createHomeworkAssignment: (payload)=>request("/api/teacher/assignments", {
            method: "POST",
            body: payload
        }),
    getMyCreatedAssignments: ()=>request("/api/teacher/assignments"),
    gradeSubmission: (assignmentSlug, studentSlug, payload)=>request(`/api/teacher/assignments/${assignmentSlug}/submissions/${studentSlug}/grade`, {
            method: "PATCH",
            body: payload
        }),
    // --- Homework / Assignments: Student ---
    getMyVisibleAssignments: ()=>request("/api/student/assignments"),
    submitHomeworkAssignment: (slug, payload)=>request(`/api/student/assignments/${slug}/submit`, {
            method: "POST",
            body: payload
        }),
    // --- Homework / Assignments: shared detail ---
    getAssignmentDetail: (slug)=>request(`/api/assignments/${slug}`),
    // --- Teacher: Timetable / Schedule ---
    getMyTeacherSchedule: ()=>request("/api/teacher/schedule"),
    upsertTimetableSlot: (payload)=>request("/api/teacher/schedule/slots", {
            method: "POST",
            body: payload
        }),
    deleteTimetableSlot: (id)=>request(`/api/teacher/schedule/slots/${id}`, {
            method: "DELETE"
        }),
    // --- Student: Timetable ---
    getMyStudentTimetable: ()=>request("/api/student/timetable"),
    // --- Teacher: Syllabus ---
    upsertSyllabusProgress: (payload)=>request("/api/teacher/syllabus", {
            method: "POST",
            body: payload
        }),
    getMyTeacherSyllabus: ()=>request("/api/teacher/syllabus"),
    // --- Student: Syllabus ---
    getMyStudentSyllabus: ()=>request("/api/student/syllabus"),
    // --- Teacher: Study Materials ---
    createStudyMaterial: (payload)=>request("/api/teacher/materials", {
            method: "POST",
            body: payload
        }),
    getMyTeacherMaterials: ()=>request("/api/teacher/materials"),
    deleteStudyMaterial: (slug)=>request(`/api/teacher/materials/${slug}`, {
            method: "DELETE"
        }),
    // --- Student: Study Materials ---
    getMyStudentMaterials: ()=>request("/api/student/materials"),
    // --- Student: Study Diary (personal, self-only) ---
    createDiaryEntry: (payload)=>request("/api/student/diary", {
            method: "POST",
            body: payload
        }),
    getMyDiaryEntries: ()=>request("/api/student/diary"),
    deleteDiaryEntry: (id)=>request(`/api/student/diary/${id}`, {
            method: "DELETE"
        }),
    // --- Class Performance ---
    // Teacher
    getPerformanceSetup: ()=>request("/api/class-performance/teacher/setup"),
    createPerformanceCategory: (payload)=>request("/api/class-performance/teacher/categories", {
            method: "POST",
            body: payload
        }),
    updatePerformanceCategory: (id, payload)=>request(`/api/class-performance/teacher/categories/${id}`, {
            method: "PATCH",
            body: payload
        }),
    deletePerformanceCategory: (id)=>request(`/api/class-performance/teacher/categories/${id}`, {
            method: "DELETE"
        }),
    savePerformanceSettings: (payload)=>request("/api/class-performance/teacher/settings", {
            method: "PUT",
            body: payload
        }),
    awardPerformancePoints: (payload)=>request("/api/class-performance/teacher/awards", {
            method: "POST",
            body: payload
        }),
    undoPerformanceBatch: (batchId)=>request(`/api/class-performance/teacher/batches/${batchId}/undo`, {
            method: "POST"
        }),
    deletePerformanceEvent: (id)=>request(`/api/class-performance/teacher/events/${id}`, {
            method: "DELETE"
        }),
    restorePerformanceEvent: (id)=>request(`/api/class-performance/teacher/events/${id}/restore`, {
            method: "POST"
        }),
    getPerformanceSummary: (sectionId, params)=>request(`/api/class-performance/teacher/sections/${sectionId}/summary`, {
            query: params
        }),
    getPerformanceLeaderboard: (sectionId, params)=>request(`/api/class-performance/teacher/sections/${sectionId}/leaderboard`, {
            query: params
        }),
    getPerformanceHistory: (sectionId, params)=>request(`/api/class-performance/teacher/sections/${sectionId}/history`, {
            query: params
        }),
    getPerformanceExportExams: (sectionId)=>request(`/api/class-performance/teacher/sections/${sectionId}/exams`),
    exportPerformanceToExam: (sectionId, payload)=>request(`/api/class-performance/teacher/sections/${sectionId}/export-to-exam`, {
            method: "POST",
            body: payload
        }),
    getPerformanceTeacherSnapshot: (params)=>request("/api/class-performance/teacher/snapshot", {
            query: params
        }),
    // Student
    getMyPerformance: (params)=>request("/api/class-performance/student/overview", {
            query: params
        }),
    getMyPerformanceHistory: (params)=>request("/api/class-performance/student/history", {
            query: params
        }),
    // --- Class Performance: points requests ---
    getMyPerformanceRequestOptions: ()=>request("/api/class-performance/student/request-options"),
    createPerformanceRequest: (payload)=>request("/api/class-performance/student/requests", {
            method: "POST",
            body: payload
        }),
    getMyPerformanceRequests: (params)=>request("/api/class-performance/student/requests", {
            query: params
        }),
    cancelPerformanceRequest: (id)=>request(`/api/class-performance/student/requests/${id}/cancel`, {
            method: "POST"
        }),
    getTeacherPerformanceRequests: (params)=>request("/api/class-performance/teacher/requests", {
            query: params
        }),
    getPerformancePendingCount: ()=>request("/api/class-performance/teacher/requests/pending-count"),
    approvePerformanceRequest: (id, payload)=>request(`/api/class-performance/teacher/requests/${id}/approve`, {
            method: "POST",
            body: payload || {}
        }),
    rejectPerformanceRequest: (id, payload)=>request(`/api/class-performance/teacher/requests/${id}/reject`, {
            method: "POST",
            body: payload || {}
        }),
    // --- Teacher feedback ---
    getFeedbackOptions: ()=>request("/api/teacher-feedback/student/options"),
    submitTeacherFeedback: (payload)=>request("/api/teacher-feedback/student", {
            method: "PUT",
            body: payload
        }),
    getMyTeacherFeedbackSummary: ()=>request("/api/teacher-feedback/teacher/summary"),
    getSchoolFeedbackOverview: ()=>request("/api/teacher-feedback/school/overview"),
    getSchoolTeacherFeedback: (teacherId, params)=>request(`/api/teacher-feedback/school/teachers/${teacherId}`, {
            query: params
        }),
    // --- Public platform config (no auth) ---
    getPublicConfig: ()=>request("/api/public/config"),
    // --- Platform admin (SUPER_ADMIN only) ---
    getAdminCatalog: ()=>request("/api/admin/catalog"),
    getAdminOverview: ()=>request("/api/admin/overview"),
    previewAdminSchoolCode: (params)=>request("/api/admin/schools/preview-code", {
            query: params
        }),
    getAdminSchools: (params)=>request("/api/admin/schools", {
            query: params
        }),
    getAdminSchool: (slug)=>request(`/api/admin/schools/${slug}`),
    createAdminSchool: (payload)=>request("/api/admin/schools", {
            method: "POST",
            body: payload
        }),
    updateAdminSchool: (slug, payload)=>request(`/api/admin/schools/${slug}`, {
            method: "PATCH",
            body: payload
        }),
    setAdminSchoolStatus: (slug, payload)=>request(`/api/admin/schools/${slug}/status`, {
            method: "POST",
            body: payload
        }),
    deleteAdminSchool: (slug, payload)=>request(`/api/admin/schools/${slug}`, {
            method: "DELETE",
            body: payload
        }),
    resetAdminPrincipalPassword: (slug)=>request(`/api/admin/schools/${slug}/principal/reset-password`, {
            method: "POST"
        }),
    updateAdminPrincipal: (slug, payload)=>request(`/api/admin/schools/${slug}/principal`, {
            method: "PATCH",
            body: payload
        }),
    getAdminUsers: (params)=>request("/api/admin/users", {
            query: params
        }),
    setAdminUserStatus: (slug, active)=>request(`/api/admin/users/${slug}/status`, {
            method: "POST",
            body: {
                active
            }
        }),
    resetAdminUserPassword: (slug)=>request(`/api/admin/users/${slug}/reset-password`, {
            method: "POST"
        }),
    getAdminAdmins: ()=>request("/api/admin/admins"),
    createAdminAdmin: (payload)=>request("/api/admin/admins", {
            method: "POST",
            body: payload
        }),
    getAdminSettings: ()=>request("/api/admin/settings"),
    updateAdminSettings: (payload)=>request("/api/admin/settings", {
            method: "PATCH",
            body: payload
        }),
    getAdminAudit: (params)=>request("/api/admin/audit", {
            query: params
        }),
    // --- Notifications / search / profile ---
    getNotifications: ()=>request("/api/notifications"),
    markNotificationRead: (id)=>request(`/api/notifications/${id}/read`, {
            method: "POST"
        }),
    markAllNotificationsRead: ()=>request("/api/notifications/read-all", {
            method: "POST"
        }),
    globalSearch: (q)=>request("/api/search", {
            query: {
                q
            }
        }),
    getMyProfile: ()=>request("/api/auth/profile"),
    updateMyProfile: (payload)=>request("/api/auth/profile", {
            method: "PATCH",
            body: payload
        }),
    // --- Academic structure / subjects / permissions / account form options ---
    getAcademicStructure: ()=>request("/api/school/structure"),
    getSubjectCatalog: ()=>request("/api/school/subjects"),
    getSectionOptions: ()=>request("/api/school/section-options"),
    setAccountPermissions: (kind, slug, permissions)=>request(`/api/school/${kind === "teacher" ? "teachers" : "staff"}/${slug}/permissions`, {
            method: "PUT",
            body: {
                permissions
            }
        })
};
}),
"[project]/src/store/authStore.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAuthStore",
    ()=>useAuthStore
]);
// src/store/authStore.js
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-ssr] (ecmascript)");
;
;
const errorMessage = (err, fallback)=>err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ApiError"] ? err.message : fallback;
// 1. Initialize BroadcastChannel (Guarded for SSR/Next.js)
const authChannel = ("TURBOPACK compile-time value", "undefined") !== "undefined" && "BroadcastChannel" in window ? "TURBOPACK unreachable" : null;
const useAuthStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set, get)=>{
    // Listen for logout events coming from OTHER tabs
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return {
        user: null,
        mustChangePassword: false,
        hydrated: false,
        isLoading: false,
        error: null,
        login: async ({ email, password })=>{
            set({
                isLoading: true,
                error: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].login({
                    email,
                    password
                });
                const userData = res.data?.user || res.user || null;
                set({
                    user: userData,
                    mustChangePassword: !!res.data?.mustChangePassword,
                    hydrated: true,
                    isLoading: false,
                    error: null
                });
                // Broadcast LOGIN to sync other tabs if needed
                authChannel?.postMessage({
                    type: "LOGIN"
                });
                return {
                    success: true,
                    user: userData
                };
            } catch (err) {
                const message = errorMessage(err, "Login failed. Please try again.");
                set({
                    isLoading: false,
                    error: message
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        registerSchool: async (payload)=>{
            set({
                isLoading: true,
                error: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].registerSchool(payload);
                const userData = res.data?.user || res.user || null;
                set({
                    user: userData,
                    mustChangePassword: false,
                    hydrated: true,
                    isLoading: false,
                    error: null
                });
                return {
                    success: true,
                    user: userData
                };
            } catch (err) {
                const message = errorMessage(err, "Registration failed.");
                set({
                    isLoading: false,
                    error: message
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        fetchMe: async ()=>{
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].me();
                const userData = res.data?.user || res.user || null;
                if (userData) {
                    set({
                        user: userData,
                        hydrated: true,
                        mustChangePassword: !!res.data?.mustChangePassword
                    });
                    return {
                        success: true,
                        user: userData
                    };
                }
                set({
                    user: null,
                    hydrated: true
                });
                return {
                    success: false
                };
            } catch (err) {
                set({
                    user: null,
                    hydrated: true
                });
                return {
                    success: false,
                    status: err?.status || 0
                };
            }
        },
        /**
     * Logout — server revokes session, local state is cleared,
     * and a message is broadcasted to all other open tabs.
     */ logout: async ()=>{
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].logout();
            } catch  {
            /* ignore network failure */ }
            // Clear local state
            set({
                user: null,
                mustChangePassword: false,
                hydrated: true,
                error: null
            });
            // 2. Broadcast logout event to all other tabs
            authChannel?.postMessage({
                type: "LOGOUT"
            });
        },
        hydrateAfterVerify: async ()=>{
            set({
                isLoading: true
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].me();
                const userData = res.data?.user || res.user || null;
                set({
                    user: userData,
                    mustChangePassword: !!res.data?.mustChangePassword,
                    hydrated: true,
                    isLoading: false,
                    error: null
                });
                return {
                    success: true,
                    user: userData
                };
            } catch (err) {
                const message = errorMessage(err, "Failed to load your account.");
                set({
                    isLoading: false,
                    error: message,
                    hydrated: true
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        forgotPassword: async ({ email })=>{
            set({
                isLoading: true,
                error: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].forgotPassword({
                    email
                });
                set({
                    isLoading: false
                });
                return {
                    success: true,
                    message: res.message || "Check your email."
                };
            } catch (err) {
                const message = errorMessage(err, "Failed to process request.");
                set({
                    isLoading: false,
                    error: message
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        resetPassword: async ({ resetToken, newPassword })=>{
            set({
                isLoading: true,
                error: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].resetPassword({
                    resetToken,
                    newPassword
                });
                set({
                    isLoading: false
                });
                return {
                    success: true,
                    message: res.message || "Password reset."
                };
            } catch (err) {
                const message = errorMessage(err, "Password reset failed.");
                set({
                    isLoading: false,
                    error: message
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        changePassword: async (oldPassword, newPassword)=>{
            set({
                isLoading: true,
                error: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"].changePassword({
                    oldPassword,
                    newPassword
                });
                set({
                    isLoading: false,
                    mustChangePassword: false
                });
                return {
                    success: true,
                    message: res.message || "Password updated."
                };
            } catch (err) {
                const message = errorMessage(err, "Failed to change password.");
                set({
                    isLoading: false,
                    error: message
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        clearError: ()=>set({
                error: null
            })
    };
});
}),
"[project]/src/app/(auth)/login/page.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LoginPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.mjs [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye-off.mjs [app-ssr] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs [app-ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/authStore.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function LoginForm() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuthStore"])((s)=>s.login);
    const fromPath = searchParams.get("from") || "/dashboard";
    const [showPassword, setShowPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        email: "",
        password: ""
    });
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [successMsg, setSuccessMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setFormError("");
        setSuccessMsg("");
        setIsLoading(true);
        const result = await login({
            email: formData.email,
            password: formData.password
        });
        setIsLoading(false);
        if (!result.success) {
            setFormError(result.error || "Invalid email or password.");
            return;
        }
        setSuccessMsg("Authentication successful! Redirecting to dashboard...");
        setTimeout(()=>{
            router.replace(fromPath);
        }, 400);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#0b1226] flex items-center justify-center p-4 relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/src/app/(auth)/login/page.jsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -bottom-32 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/src/app/(auth)/login/page.jsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-md lg:max-w-4xl relative z-10 py-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "inline-flex items-center gap-3 group mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#1d3bb5] text-white shadow-lg shadow-primary/30",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                            className: "h-6 w-6 transition-transform group-hover:scale-110"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                            lineNumber: 66,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-left",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block font-display text-xl font-bold tracking-tight text-white",
                                                children: "EduSphere"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                lineNumber: 69,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block text-[11px] font-semibold tracking-widest text-gold uppercase -mt-1",
                                                children: "Institutional SaaS"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                lineNumber: 72,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-display font-bold text-white tracking-tight",
                                children: "Portal Login"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-slate-400 mt-1",
                                children: "Log in to manage your academic profile & dashboard"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-5 lg:grid-cols-2 lg:items-start",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-2xl p-8 shadow-2xl border border-slate-100",
                            children: [
                                formError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-4 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-600 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                            lineNumber: 91,
                                            columnNumber: 17
                                        }, this),
                                        formError
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, this),
                                successMsg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-medium text-emerald-700 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                            className: "h-4 w-4 shrink-0 text-emerald-600"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                            lineNumber: 98,
                                            columnNumber: 17
                                        }, this),
                                        successMsg
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    onSubmit: handleSubmit,
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider",
                                                    children: "Login ID or personal email"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                    lineNumber: 106,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                                            className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                            lineNumber: 110,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "email",
                                                            required: true,
                                                            placeholder: "edna.krabappel.a3f9k1b4@edusphere.app",
                                                            value: formData.email,
                                                            onChange: (e)=>setFormData({
                                                                    ...formData,
                                                                    email: e.target.value
                                                                }),
                                                            className: "w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-primary focus:bg-white transition-all"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                            lineNumber: 111,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                    lineNumber: 109,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1.5 text-[11px] text-slate-500 leading-relaxed",
                                                    children: "Use the alias we emailed you, or your personal / parent email."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                    lineNumber: 122,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                            lineNumber: 105,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between mb-1.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "block text-xs font-bold text-slate-700 uppercase tracking-wider",
                                                            children: "Password"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                            lineNumber: 130,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            href: "/forgot-password",
                                                            className: "text-[11px] font-semibold text-primary hover:underline",
                                                            children: "Forgot?"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                            lineNumber: 133,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                    lineNumber: 129,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                            className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                            lineNumber: 141,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: showPassword ? "text" : "password",
                                                            required: true,
                                                            placeholder: "••••••••",
                                                            value: formData.password,
                                                            onChange: (e)=>setFormData({
                                                                    ...formData,
                                                                    password: e.target.value
                                                                }),
                                                            className: "w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-primary focus:bg-white transition-all"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                            lineNumber: 142,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>setShowPassword(!showPassword),
                                                            "aria-label": showPassword ? "Hide password" : "Show password",
                                                            className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600",
                                                            children: showPassword ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                                                className: "h-4 w-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                                lineNumber: 159,
                                                                columnNumber: 23
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                className: "h-4 w-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                                lineNumber: 161,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                            lineNumber: 152,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                    lineNumber: 140,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                            lineNumber: 128,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            disabled: isLoading,
                                            className: "w-full bg-[#0f1a3a] text-white font-bold text-xs py-3.5 px-4 rounded-xl hover:bg-primary transition-all shadow-md flex items-center justify-center gap-2 group disabled:opacity-70 mt-2 cursor-pointer",
                                            children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                lineNumber: 174,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    "Sign In to Portal",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "h-4 w-4 transition-transform group-hover:translate-x-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                        lineNumber: 178,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                                            lineNumber: 168,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-5 pt-4 border-t border-slate-100 text-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-500",
                                        children: [
                                            "Want to register your school institution?",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/register",
                                                className: "font-bold text-primary hover:underline",
                                                children: "Register School"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                lineNumber: 188,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                                        lineNumber: 186,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                    lineNumber: 185,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 pt-4 border-t border-slate-100 text-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                className: "h-3.5 w-3.5 text-emerald-600"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(auth)/login/page.jsx",
                                                lineNumber: 200,
                                                columnNumber: 17
                                            }, this),
                                            "256-Bit Encrypted Institutional Access"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                                        lineNumber: 199,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(auth)/login/page.jsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center mt-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "text-xs text-slate-400 hover:text-white transition-colors",
                            children: "← Back to Main Website"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(auth)/login/page.jsx",
                            lineNumber: 209,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(auth)/login/page.jsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(auth)/login/page.jsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(auth)/login/page.jsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
function LoginPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-[#0b1226] flex items-center justify-center p-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "h-8 w-8 border-2 border-white/30 border-t-white rounded-full animate-spin"
            }, void 0, false, {
                fileName: "[project]/src/app/(auth)/login/page.jsx",
                lineNumber: 226,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/(auth)/login/page.jsx",
            lineNumber: 225,
            columnNumber: 9
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LoginForm, {}, void 0, false, {
            fileName: "[project]/src/app/(auth)/login/page.jsx",
            lineNumber: 230,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/(auth)/login/page.jsx",
        lineNumber: 223,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_0pabpws._.js.map