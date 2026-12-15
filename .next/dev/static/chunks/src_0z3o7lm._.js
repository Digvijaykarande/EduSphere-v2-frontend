(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/common/PageWrapper.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PageWrapper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
"use client";
;
;
;
;
function PageWrapper(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(8);
    if ($[0] !== "99194fa6fcc0756e136110fa1d023291000380c436985041197aba69c598df64") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "99194fa6fcc0756e136110fa1d023291000380c436985041197aba69c598df64";
    }
    const { children, className: t1 } = t0;
    const className = t1 === undefined ? "" : t1;
    let t2;
    let t3;
    let t4;
    let t5;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            opacity: 0,
            y: 15
        };
        t3 = {
            opacity: 1,
            y: 0
        };
        t4 = {
            opacity: 0,
            y: 15
        };
        t5 = {
            duration: 0.25,
            ease: "easeInOut"
        };
        $[1] = t2;
        $[2] = t3;
        $[3] = t4;
        $[4] = t5;
    } else {
        t2 = $[1];
        t3 = $[2];
        t4 = $[3];
        t5 = $[4];
    }
    let t6;
    if ($[5] !== children || $[6] !== className) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t2,
            animate: t3,
            exit: t4,
            transition: t5,
            className: className,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/common/PageWrapper.jsx",
            lineNumber: 52,
            columnNumber: 10
        }, this);
        $[5] = children;
        $[6] = className;
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    return t6;
}
_c = PageWrapper;
var _c;
__turbopack_context__.k.register(_c, "PageWrapper");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/attendance.utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Display-facing role permission map. Keys are the human-readable labels
// used throughout the attendance UI (tabs, headers, etc.) — NOT the
// backend's ROLES enum. See ROLE_TO_SCOPE below for how a real logged-in
// user's backend role maps into this scope system.
__turbopack_context__.s([
    "PERIODS",
    ()=>PERIODS,
    "ROLE_PERMISSIONS",
    ()=>ROLE_PERMISSIONS,
    "STATUS_CYCLE",
    ()=>STATUS_CYCLE,
    "STATUS_META",
    ()=>STATUS_META,
    "SUBJECTS",
    ()=>SUBJECTS,
    "getDisplayRole",
    ()=>getDisplayRole,
    "getScopeForBackendRole",
    ()=>getScopeForBackendRole,
    "inputClass",
    ()=>inputClass
]);
const ROLE_PERMISSIONS = {
    "Super Admin": {
        scope: "school"
    },
    Principal: {
        scope: "school"
    },
    Teacher: {
        scope: "class"
    },
    Student: {
        scope: "self"
    }
};
// Bridges the backend's ROLES enum (SUPER_ADMIN/SCHOOL/TEACHER/STUDENT,
// from useAuthStore's real `user.role`) to the scope this attendance module
// understands. This is the ONLY place that translation happens — components
// should call getScopeForBackendRole(user.role) rather than hardcoding role
// string comparisons themselves.
const BACKEND_ROLE_TO_LABEL = {
    SUPER_ADMIN: "Super Admin",
    SCHOOL: "Principal",
    TEACHER: "Teacher",
    STUDENT: "Student"
};
function getDisplayRole(backendRole) {
    return BACKEND_ROLE_TO_LABEL[backendRole] || null;
}
function getScopeForBackendRole(backendRole) {
    const label = getDisplayRole(backendRole);
    return label ? ROLE_PERMISSIONS[label]?.scope : null;
}
const SUBJECTS = [
    "Mathematics",
    "English",
    "Science",
    "Physics",
    "Chemistry",
    "Biology",
    "History",
    "Geography",
    "Computer Science",
    "Physical Education",
    "Art",
    "Music"
];
const PERIODS = [
    "1st Period (09:00 AM - 09:45 AM)",
    "2nd Period (10:00 AM - 10:45 AM)",
    "3rd Period (11:00 AM - 11:45 AM)"
];
const STATUS_META = {
    present: {
        label: "Present",
        seat: "bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-500/20 dark:border-emerald-500/40 dark:text-emerald-300"
    },
    absent: {
        label: "Absent",
        seat: "bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-500/20 dark:border-rose-500/40 dark:text-rose-300"
    },
    late: {
        label: "Late",
        seat: "bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-500/20 dark:border-amber-500/40 dark:text-amber-300"
    },
    "not-marked": {
        label: "Not Marked",
        seat: "bg-white border-slate-200 text-slate-400 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-500"
    }
};
const STATUS_CYCLE = [
    "not-marked",
    "present",
    "absent",
    "late"
];
const inputClass = "dash-focus w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg py-2 px-3 text-sm text-slate-700 dark:text-slate-200";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/use-leave-store.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLeaveStore",
    ()=>useLeaveStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
;
;
const errorMessage = (err, fallback)=>err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiError"] ? err.message : fallback;
// Adapts a backend LeaveRequest doc to the shape the existing components
// (LeaveInbox, LeaveApplicationsPanel, StudentAttendanceView) already expect:
// { id, name, section, from, to, reason, status }. Keeping this mapping in
// one place means the UI components didn't need to be rewritten.
function normalizeLeave(doc) {
    if (!doc) return doc;
    const statusLabel = doc.status === "APPROVED" ? "Approved" : doc.status === "DENIED" ? "Denied" : "Pending";
    return {
        id: doc.slug,
        slug: doc.slug,
        name: doc.applicantUserId?.name || doc.applicantUserId?.email || "Unknown",
        section: doc.sectionId?.gradeClass ? `${doc.sectionId.gradeClass} - ${doc.sectionId.section}` : undefined,
        from: doc.fromDate ? doc.fromDate.slice(0, 10) : "",
        to: doc.toDate ? doc.toDate.slice(0, 10) : "",
        reason: doc.reason,
        status: statusLabel,
        reviewerNote: doc.reviewerNote || ""
    };
}
const useLeaveStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        // Own leave history (for the currently logged-in student or teacher).
        myLeaves: [],
        myLeavesLoading: false,
        // Approval inbox — student leaves (for a class teacher) or teacher leaves
        // (for the school). Same shape either way: { id, status, ... }.
        inbox: [],
        inboxLoading: false,
        inboxError: null,
        submitting: false,
        submitError: null,
        fetchMyLeaves: async ()=>{
            set({
                myLeavesLoading: true
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyLeaves();
                set({
                    myLeaves: (res.data?.leaves || []).map(normalizeLeave),
                    myLeavesLoading: false
                });
                return {
                    success: true
                };
            } catch (err) {
                set({
                    myLeavesLoading: false
                });
                return {
                    success: false,
                    error: errorMessage(err, "Failed to load leave history.")
                };
            }
        },
        // Matches the shape LeaveApplyForm/StudentLeaveForm already call onSubmit
        // with: { from, to, reason, ...meta }. Backend expects fromDate/toDate.
        submitLeave: async ({ from, to, reason })=>{
            set({
                submitting: true,
                submitError: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].applyForLeave({
                    fromDate: from,
                    toDate: to,
                    reason
                });
                const leave = normalizeLeave(res.data?.leave);
                set((s)=>({
                        myLeaves: leave ? [
                            leave,
                            ...s.myLeaves
                        ] : s.myLeaves,
                        submitting: false
                    }));
                return {
                    success: true,
                    leave
                };
            } catch (err) {
                const message = errorMessage(err, "Failed to submit leave application.");
                set({
                    submitting: false,
                    submitError: message
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        fetchInbox: async (params)=>{
            set({
                inboxLoading: true,
                inboxError: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getLeaveInbox(params);
                set({
                    inbox: (res.data?.leaves || []).map(normalizeLeave),
                    inboxLoading: false
                });
                return {
                    success: true
                };
            } catch (err) {
                const message = errorMessage(err, "Failed to load leave requests.");
                set({
                    inboxLoading: false,
                    inboxError: message
                });
                return {
                    success: false,
                    error: message
                };
            }
        },
        approveLeave: async (slug, reviewerNote)=>{
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].approveLeave(slug, reviewerNote);
                set((s)=>({
                        inbox: s.inbox.filter((r)=>r.slug !== slug)
                    }));
                return {
                    success: true
                };
            } catch (err) {
                return {
                    success: false,
                    error: errorMessage(err, "Failed to approve leave.")
                };
            }
        },
        denyLeave: async (slug, reviewerNote)=>{
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].denyLeave(slug, reviewerNote);
                set((s)=>({
                        inbox: s.inbox.filter((r)=>r.slug !== slug)
                    }));
                return {
                    success: true
                };
            } catch (err) {
                return {
                    success: false,
                    error: errorMessage(err, "Failed to deny leave.")
                };
            }
        }
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/select.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Select",
    ()=>Select,
    "SelectContent",
    ()=>SelectContent,
    "SelectGroup",
    ()=>SelectGroup,
    "SelectItem",
    ()=>SelectItem,
    "SelectLabel",
    ()=>SelectLabel,
    "SelectScrollDownButton",
    ()=>SelectScrollDownButton,
    "SelectScrollUpButton",
    ()=>SelectScrollUpButton,
    "SelectSeparator",
    ()=>SelectSeparator,
    "SelectTrigger",
    ()=>SelectTrigger,
    "SelectValue",
    ()=>SelectValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__ = __turbopack_context__.i("[project]/node_modules/@base-ui/react/select/index.parts.mjs [app-client] (ecmascript) <export * as Select>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDownIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.mjs [app-client] (ecmascript) <export default as ChevronUpIcon>");
"use client";
;
;
;
;
;
;
/**
 * Walk the children tree and collect every <SelectItem value=...>.
 * Base UI only knows an item's label while the popup is open, so without this
 * the closed trigger would print the raw value (e.g. a Mongo id).
 */ function collectItems(children, out = []) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].forEach(children, (child)=>{
        if (!/*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidElement"](child)) return;
        if (child.type === SelectItem && child.props.value !== undefined) {
            out.push({
                value: child.props.value,
                label: child.props.children
            });
        } else if (child.props?.children) {
            collectItems(child.props.children, out);
        }
    });
    return out;
}
/**
 * shadcn Select with two safety nets:
 *  1. labels are resolved automatically (see collectItems);
 *  2. `value={undefined}` is treated as "controlled, empty" so a select never
 *     flips between uncontrolled and controlled (React/Base UI warning).
 */ function Select(allProps) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let children;
    let items;
    let rest;
    if ($[1] !== allProps) {
        ({ children, items, ...rest } = allProps);
        if (Object.prototype.hasOwnProperty.call(rest, "value") && rest.value === undefined) {
            rest.value = null;
        }
        $[1] = allProps;
        $[2] = children;
        $[3] = items;
        $[4] = rest;
    } else {
        children = $[2];
        items = $[3];
        rest = $[4];
    }
    let t0;
    if ($[5] !== children || $[6] !== items) {
        t0 = items ?? collectItems(children);
        $[5] = children;
        $[6] = items;
        $[7] = t0;
    } else {
        t0 = $[7];
    }
    const resolved = t0;
    let t1;
    if ($[8] !== children || $[9] !== resolved || $[10] !== rest) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Root, {
            items: resolved,
            ...rest,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 76,
            columnNumber: 10
        }, this);
        $[8] = children;
        $[9] = resolved;
        $[10] = rest;
        $[11] = t1;
    } else {
        t1 = $[11];
    }
    return t1;
}
_c = Select;
function SelectGroup(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("scroll-my-1 p-1", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Group, {
            "data-slot": "select-group",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 118,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c1 = SelectGroup;
function SelectValue(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-1 text-left", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Value, {
            "data-slot": "select-value",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 159,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c2 = SelectValue;
function SelectTrigger(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(14);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 14; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let children;
    let className;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ className, size: t1, children, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = className;
        $[4] = props;
        $[5] = t1;
    } else {
        children = $[2];
        className = $[3];
        props = $[4];
        t1 = $[5];
    }
    const size = t1 === undefined ? "default" : t1;
    let t2;
    if ($[6] !== className) {
        t2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex w-fit max-w-full items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className);
        $[6] = className;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    let t3;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Icon, {
            render: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {
                className: "pointer-events-none size-4 text-muted-foreground"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/select.jsx",
                lineNumber: 209,
                columnNumber: 40
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 209,
            columnNumber: 10
        }, this);
        $[8] = t3;
    } else {
        t3 = $[8];
    }
    let t4;
    if ($[9] !== children || $[10] !== props || $[11] !== size || $[12] !== t2) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Trigger, {
            "data-slot": "select-trigger",
            "data-size": size,
            className: t2,
            ...props,
            children: [
                children,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 216,
            columnNumber: 10
        }, this);
        $[9] = children;
        $[10] = props;
        $[11] = size;
        $[12] = t2;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    return t4;
}
_c3 = SelectTrigger;
function SelectContent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(28);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 28; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let children;
    let className;
    let props;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    if ($[1] !== t0) {
        ({ className, children, side: t1, sideOffset: t2, align: t3, alignOffset: t4, alignItemWithTrigger: t5, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = className;
        $[4] = props;
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
        $[8] = t4;
        $[9] = t5;
    } else {
        children = $[2];
        className = $[3];
        props = $[4];
        t1 = $[5];
        t2 = $[6];
        t3 = $[7];
        t4 = $[8];
        t5 = $[9];
    }
    const side = t1 === undefined ? "bottom" : t1;
    const sideOffset = t2 === undefined ? 4 : t2;
    const align = t3 === undefined ? "center" : t3;
    const alignOffset = t4 === undefined ? 0 : t4;
    const alignItemWithTrigger = t5 === undefined ? false : t5;
    let t6;
    if ($[10] !== className) {
        t6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className);
        $[10] = className;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollUpButton, {}, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 288,
            columnNumber: 10
        }, this);
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== children) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].List, {
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 295,
            columnNumber: 10
        }, this);
        $[13] = children;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    let t9;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollDownButton, {}, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 303,
            columnNumber: 10
        }, this);
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] !== alignItemWithTrigger || $[17] !== props || $[18] !== t6 || $[19] !== t8) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Popup, {
            "data-slot": "select-content",
            "data-align-trigger": alignItemWithTrigger,
            className: t6,
            ...props,
            children: [
                t7,
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 310,
            columnNumber: 11
        }, this);
        $[16] = alignItemWithTrigger;
        $[17] = props;
        $[18] = t6;
        $[19] = t8;
        $[20] = t10;
    } else {
        t10 = $[20];
    }
    let t11;
    if ($[21] !== align || $[22] !== alignItemWithTrigger || $[23] !== alignOffset || $[24] !== side || $[25] !== sideOffset || $[26] !== t10) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Portal, {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Positioner, {
                side: side,
                sideOffset: sideOffset,
                align: align,
                alignOffset: alignOffset,
                alignItemWithTrigger: alignItemWithTrigger,
                className: "isolate z-[1100]",
                children: t10
            }, void 0, false, {
                fileName: "[project]/src/components/ui/select.jsx",
                lineNumber: 321,
                columnNumber: 35
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 321,
            columnNumber: 11
        }, this);
        $[21] = align;
        $[22] = alignItemWithTrigger;
        $[23] = alignOffset;
        $[24] = side;
        $[25] = sideOffset;
        $[26] = t10;
        $[27] = t11;
    } else {
        t11 = $[27];
    }
    return t11;
}
_c4 = SelectContent;
function SelectLabel(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-1.5 py-1 text-xs text-muted-foreground", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].GroupLabel, {
            "data-slot": "select-label",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 366,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c5 = SelectLabel;
function SelectItem(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(14);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 14; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let children;
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, children, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = className;
        $[4] = props;
    } else {
        children = $[2];
        className = $[3];
        props = $[4];
    }
    let t1;
    if ($[5] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className);
        $[5] = className;
        $[6] = t1;
    } else {
        t1 = $[6];
    }
    let t2;
    if ($[7] !== children) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].ItemText, {
            className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap",
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 411,
            columnNumber: 10
        }, this);
        $[7] = children;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    let t3;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].ItemIndicator, {
            render: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/select.jsx",
                lineNumber: 419,
                columnNumber: 49
            }, this),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                className: "pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/select.jsx",
                lineNumber: 419,
                columnNumber: 148
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 419,
            columnNumber: 10
        }, this);
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    let t4;
    if ($[10] !== props || $[11] !== t1 || $[12] !== t2) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Item, {
            "data-slot": "select-item",
            className: t1,
            ...props,
            children: [
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 426,
            columnNumber: 10
        }, this);
        $[10] = props;
        $[11] = t1;
        $[12] = t2;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    return t4;
}
_c6 = SelectItem;
function SelectSeparator(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("pointer-events-none -mx-1 my-1 h-px bg-border", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].Separator, {
            "data-slot": "select-separator",
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 468,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c7 = SelectSeparator;
function SelectScrollUpButton(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUpIcon$3e$__["ChevronUpIcon"], {}, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 509,
            columnNumber: 10
        }, this);
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[7] !== props || $[8] !== t1) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].ScrollUpArrow, {
            "data-slot": "select-scroll-up-button",
            className: t1,
            ...props,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 516,
            columnNumber: 10
        }, this);
        $[7] = props;
        $[8] = t1;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    return t3;
}
_c8 = SelectScrollUpButton;
function SelectScrollDownButton(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "85f64de4f5f49ef0755aacb7847959499377ce7964896681cf3a74e6d56e2abb";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDownIcon$3e$__["ChevronDownIcon"], {}, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 557,
            columnNumber: 10
        }, this);
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[7] !== props || $[8] !== t1) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$select$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Select$3e$__["Select"].ScrollDownArrow, {
            "data-slot": "select-scroll-down-button",
            className: t1,
            ...props,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/ui/select.jsx",
            lineNumber: 564,
            columnNumber: 10
        }, this);
        $[7] = props;
        $[8] = t1;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    return t3;
}
_c9 = SelectScrollDownButton;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "Select");
__turbopack_context__.k.register(_c1, "SelectGroup");
__turbopack_context__.k.register(_c2, "SelectValue");
__turbopack_context__.k.register(_c3, "SelectTrigger");
__turbopack_context__.k.register(_c4, "SelectContent");
__turbopack_context__.k.register(_c5, "SelectLabel");
__turbopack_context__.k.register(_c6, "SelectItem");
__turbopack_context__.k.register(_c7, "SelectSeparator");
__turbopack_context__.k.register(_c8, "SelectScrollUpButton");
__turbopack_context__.k.register(_c9, "SelectScrollDownButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AttendanceToolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-client] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/attendance.utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/select.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
// ----------------------------------------------------------------------
// Reusable Modern Select Component
// ----------------------------------------------------------------------
function ModernSelect(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(23);
    if ($[0] !== "7c55d98e068205d1adfa3791dfeaddf2db0d6b19b21f1df819e5445676bff08a") {
        for(let $i = 0; $i < 23; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7c55d98e068205d1adfa3791dfeaddf2db0d6b19b21f1df819e5445676bff08a";
    }
    const { value, options, onChange, icon: Icon, placeholder } = t0;
    const t1 = value || undefined;
    let t2;
    if ($[1] !== options) {
        t2 = options.map(_ModernSelectOptionsMap);
        $[1] = options;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== Icon) {
        t3 = Icon ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
            size: 16,
            className: "text-slate-400 dark:text-slate-500 shrink-0"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
            lineNumber: 39,
            columnNumber: 17
        }, this) : null;
        $[3] = Icon;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== placeholder) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectValue"], {
            placeholder: placeholder
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
            lineNumber: 47,
            columnNumber: 10
        }, this);
        $[5] = placeholder;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== t3 || $[8] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
            className: "h-11 w-full rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm font-semibold px-3.5",
            children: [
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
            lineNumber: 55,
            columnNumber: 10
        }, this);
        $[7] = t3;
        $[8] = t4;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== options.length) {
        t6 = options.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "px-3 py-2 text-xs text-slate-400",
            children: "No options available"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
            lineNumber: 64,
            columnNumber: 33
        }, this) : null;
        $[10] = options.length;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== options) {
        t7 = options.map(_ModernSelectOptionsMap2);
        $[12] = options;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== t6 || $[15] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectContent"], {
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== onChange || $[18] !== t1 || $[19] !== t2 || $[20] !== t5 || $[21] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Select"], {
            value: t1,
            onValueChange: onChange,
            items: t2,
            children: [
                t5,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[17] = onChange;
        $[18] = t1;
        $[19] = t2;
        $[20] = t5;
        $[21] = t8;
        $[22] = t9;
    } else {
        t9 = $[22];
    }
    return t9;
}
_c = ModernSelect;
// ----------------------------------------------------------------------
// Main Toolbar Component
// ----------------------------------------------------------------------
function _ModernSelectOptionsMap2(o_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
        value: o_0.value,
        children: o_0.label
    }, o_0.value, false, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
        lineNumber: 106,
        columnNumber: 10
    }, this);
}
function _ModernSelectOptionsMap(o) {
    return {
        value: o.value,
        label: o.label
    };
}
function AttendanceToolbar({ section, setSection, subject, setSubject, date, setDate, period, setPeriod, // Real, backend-driven options — a teacher's own sections (from
// TeacherAssignment) and the subjects they teach for whichever section is
// currently selected. Both are required now; there is no hardcoded
// fallback list since class/subject assignment is per-teacher data.
classOptionsOverride = [], subjectOptionsOverride = [] }) {
    _s();
    const dateInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const classOptions = classOptionsOverride.map((c)=>({
            value: c.value,
            label: `${c.class} - ${c.section}`
        }));
    const subjectOptions = subjectOptionsOverride.map((s)=>({
            value: s,
            label: s
        }));
    const periodOptions = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PERIODS"].map((p)=>({
            value: p,
            label: p
        }));
    // Programmatically trigger the hidden native date picker
    const handleDateClick = ()=>{
        try {
            if (dateInputRef.current && typeof dateInputRef.current.showPicker === "function") {
                dateInputRef.current.showPicker();
            } else {
                dateInputRef.current.focus();
            }
        } catch (error) {
            console.log("Picker API not supported in this browser environment");
        }
    };
    // Format date nicely (e.g., "Jul 23, 2026")
    const formattedDate = date ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    }) : "Select Date";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dashboard-card p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 block",
                        children: "Class & Section"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ModernSelect, {
                        value: section,
                        options: classOptions,
                        onChange: setSection,
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 block",
                        children: "Subject"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ModernSelect, {
                        value: subject,
                        options: subjectOptions,
                        onChange: setSubject,
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"]
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                lineNumber: 173,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 block",
                        children: "Date"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative group w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                ref: dateInputRef,
                                type: "date",
                                value: date,
                                onChange: (e)=>{
                                    if (e.target.value) setDate(e.target.value);
                                },
                                className: "absolute opacity-0 w-0 h-0 pointer-events-none",
                                tabIndex: -1
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handleDateClick,
                                className: "w-full flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl px-3.5 py-2.5 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                                        size: 16,
                                        className: "text-slate-400 dark:text-slate-500 shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap",
                                        children: formattedDate === "Invalid Date" ? date : formattedDate
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                                        lineNumber: 192,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                                lineNumber: 190,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                lineNumber: 181,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 block",
                        children: "Period"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 201,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ModernSelect, {
                        value: period,
                        options: periodOptions,
                        onChange: setPeriod,
                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"]
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                        lineNumber: 204,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
                lineNumber: 200,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx",
        lineNumber: 163,
        columnNumber: 10
    }, this);
}
_s(AttendanceToolbar, "j6PQqR7MhId/e8VRwtBePNSthuY=");
_c1 = AttendanceToolbar;
var _c, _c1;
__turbopack_context__.k.register(_c, "ModernSelect");
__turbopack_context__.k.register(_c1, "AttendanceToolbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BulkActionsBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-client] (ecmascript) <export default as RotateCcw>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function BulkActionsBar(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(39);
    if ($[0] !== "6c2f970400f90f8d8513368d857e62e76cd7639467ec3a3759be1e60e478e42e") {
        for(let $i = 0; $i < 39; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6c2f970400f90f8d8513368d857e62e76cd7639467ec3a3759be1e60e478e42e";
    }
    const { onMarkAll, onClearAll, query, setQuery } = t0;
    const [isDropdownOpen, setIsDropdownOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isSearchFocused, setIsSearchFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "BulkActionsBar[useEffect()]": ()=>{
                const handleClickOutside = function handleClickOutside(event) {
                    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                        setIsDropdownOpen(false);
                    }
                };
                document.addEventListener("mousedown", handleClickOutside);
                return ()=>document.removeEventListener("mousedown", handleClickOutside);
            }
        })["BulkActionsBar[useEffect()]"];
        t2 = [];
        $[1] = t1;
        $[2] = t2;
    } else {
        t1 = $[1];
        t2 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[3] !== onClearAll || $[4] !== onMarkAll) {
        t3 = ({
            "BulkActionsBar[handleAction]": (action)=>{
                if (action === "clear") {
                    onClearAll();
                } else {
                    onMarkAll(action);
                }
                setIsDropdownOpen(false);
            }
        })["BulkActionsBar[handleAction]"];
        $[3] = onClearAll;
        $[4] = onMarkAll;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    const handleAction = t3;
    let t4;
    if ($[6] !== isDropdownOpen) {
        t4 = ({
            "BulkActionsBar[<button>.onClick]": ()=>setIsDropdownOpen(!isDropdownOpen)
        })["BulkActionsBar[<button>.onClick]"];
        $[6] = isDropdownOpen;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    let t6;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            background: "#1447e6eb"
        };
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Bulk Actions"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 81,
            columnNumber: 10
        }, this);
        $[8] = t5;
        $[9] = t6;
    } else {
        t5 = $[8];
        t6 = $[9];
    }
    const t7 = `transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`;
    let t8;
    if ($[10] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
            size: 16,
            className: t7
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 91,
            columnNumber: 10
        }, this);
        $[10] = t7;
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] !== t4 || $[13] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t4,
            className: "w-full sm:w-auto flex items-center justify-between sm:justify-center gap-2 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm active:scale-95",
            style: t5,
            children: [
                t6,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 99,
            columnNumber: 10
        }, this);
        $[12] = t4;
        $[13] = t8;
        $[14] = t9;
    } else {
        t9 = $[14];
    }
    let t10;
    if ($[15] !== handleAction || $[16] !== isDropdownOpen) {
        t10 = isDropdownOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: {
                opacity: 0,
                y: 10,
                scale: 0.95
            },
            animate: {
                opacity: 1,
                y: 0,
                scale: 1
            },
            exit: {
                opacity: 0,
                y: 10,
                scale: 0.95
            },
            transition: {
                duration: 0.15,
                ease: "easeOut"
            },
            className: "absolute top-[calc(100%+8px)] left-0 w-full sm:w-48 bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] p-1.5",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-0.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "BulkActionsBar[<button>.onClick]": ()=>handleAction("present")
                        }["BulkActionsBar[<button>.onClick]"],
                        className: "flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-500/10 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors w-full text-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                size: 16,
                                className: "text-emerald-500"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                                lineNumber: 125,
                                columnNumber: 299
                            }, this),
                            " All Present"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                        lineNumber: 123,
                        columnNumber: 299
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "BulkActionsBar[<button>.onClick]": ()=>handleAction("absent")
                        }["BulkActionsBar[<button>.onClick]"],
                        className: "flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-xl hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 transition-colors w-full text-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                size: 16,
                                className: "text-rose-500"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                                lineNumber: 127,
                                columnNumber: 287
                            }, this),
                            " All Absent"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                        lineNumber: 125,
                        columnNumber: 375
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "BulkActionsBar[<button>.onClick]": ()=>handleAction("late")
                        }["BulkActionsBar[<button>.onClick]"],
                        className: "flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-xl hover:bg-amber-50 dark:hover:bg-amber-500/10 text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors w-full text-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                size: 16,
                                className: "text-amber-500"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                                lineNumber: 129,
                                columnNumber: 291
                            }, this),
                            " All Late"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                        lineNumber: 127,
                        columnNumber: 354
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-px bg-slate-100 dark:bg-slate-700/50 my-1 mx-2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                        lineNumber: 129,
                        columnNumber: 355
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "BulkActionsBar[<button>.onClick]": ()=>handleAction("clear")
                        }["BulkActionsBar[<button>.onClick]"],
                        className: "flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors w-full text-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                                lineNumber: 131,
                                columnNumber: 272
                            }, this),
                            " Clear All"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                        lineNumber: 129,
                        columnNumber: 423
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                lineNumber: 123,
                columnNumber: 260
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 108,
            columnNumber: 29
        }, this);
        $[15] = handleAction;
        $[16] = isDropdownOpen;
        $[17] = t10;
    } else {
        t10 = $[17];
    }
    let t11;
    if ($[18] !== t10) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            children: t10
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 140,
            columnNumber: 11
        }, this);
        $[18] = t10;
        $[19] = t11;
    } else {
        t11 = $[19];
    }
    let t12;
    if ($[20] !== t11 || $[21] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full sm:w-auto z-20",
            ref: dropdownRef,
            children: [
                t9,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 148,
            columnNumber: 11
        }, this);
        $[20] = t11;
        $[21] = t9;
        $[22] = t12;
    } else {
        t12 = $[22];
    }
    const t13 = `relative transition-all duration-300 ease-out ${isSearchFocused ? "w-full sm:w-72" : "w-full sm:w-48"}`;
    const t14 = `absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-300 ${isSearchFocused ? "text-indigo-700" : "text-slate-400"}`;
    let t15;
    if ($[23] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
            size: 14,
            className: t14
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 159,
            columnNumber: 11
        }, this);
        $[23] = t14;
        $[24] = t15;
    } else {
        t15 = $[24];
    }
    let t16;
    if ($[25] !== setQuery) {
        t16 = ({
            "BulkActionsBar[<input>.onChange]": (e)=>setQuery(e.target.value)
        })["BulkActionsBar[<input>.onChange]"];
        $[25] = setQuery;
        $[26] = t16;
    } else {
        t16 = $[26];
    }
    let t17;
    let t18;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "BulkActionsBar[<input>.onFocus]": ()=>setIsSearchFocused(true)
        })["BulkActionsBar[<input>.onFocus]"];
        t18 = ({
            "BulkActionsBar[<input>.onBlur]": ()=>setIsSearchFocused(false)
        })["BulkActionsBar[<input>.onBlur]"];
        $[27] = t17;
        $[28] = t18;
    } else {
        t17 = $[27];
        t18 = $[28];
    }
    let t19;
    if ($[29] !== query || $[30] !== t16) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            value: query,
            onChange: t16,
            onFocus: t17,
            onBlur: t18,
            placeholder: "Search roll / name",
            className: "w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-9 pr-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 shadow-sm"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 192,
            columnNumber: 11
        }, this);
        $[29] = query;
        $[30] = t16;
        $[31] = t19;
    } else {
        t19 = $[31];
    }
    let t20;
    if ($[32] !== t13 || $[33] !== t15 || $[34] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-end gap-3 w-full sm:w-auto ml-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t13,
                children: [
                    t15,
                    t19
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
                lineNumber: 201,
                columnNumber: 89
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 201,
            columnNumber: 11
        }, this);
        $[32] = t13;
        $[33] = t15;
        $[34] = t19;
        $[35] = t20;
    } else {
        t20 = $[35];
    }
    let t21;
    if ($[36] !== t12 || $[37] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dashboard-card p-3 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-visible",
            children: [
                t12,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx",
            lineNumber: 211,
            columnNumber: 11
        }, this);
        $[36] = t12;
        $[37] = t20;
        $[38] = t21;
    } else {
        t21 = $[38];
    }
    return t21;
}
_s(BulkActionsBar, "Zk1Y8Hua5WzjHuWH/H4OacFS+MY=");
_c = BulkActionsBar;
var _c;
__turbopack_context__.k.register(_c, "BulkActionsBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SeatGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.mjs [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/attendance.utils.js [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function SeatGrid(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "c2517bc815ffcf54eb74e354c9c1b2b8112e00731e11a432f6b57ccd8d39dfed") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c2517bc815ffcf54eb74e354c9c1b2b8112e00731e11a432f6b57ccd8d39dfed";
    }
    const { students, onCycle, query: t1 } = t0;
    const query = t1 === undefined ? "" : t1;
    let t2;
    let t3;
    if ($[1] !== onCycle || $[2] !== query || $[3] !== students) {
        const q = query.trim().toLowerCase();
        t2 = "grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 p-3 z-3";
        t3 = students.map({
            "SeatGrid[students.map()]": (s)=>{
                const dim = q && !s.name.toLowerCase().includes(q) && !String(s.rollNo).includes(q);
                const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_META"][s.status];
                const overallPct = s.overall ? parseFloat(s.overall) : null;
                const isWarning = overallPct !== null && overallPct < 75;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative group",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: {
                                "SeatGrid[students.map() > <button>.onClick]": ()=>onCycle(s.id)
                            }["SeatGrid[students.map() > <button>.onClick]"],
                            className: `w-full aspect-square rounded-lg border text-xs font-bold flex items-center justify-center transition-all hover:scale-105 ${meta.seat} ${dim ? "opacity-25" : ""}`,
                            children: s.rollNo
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                            lineNumber: 32,
                            columnNumber: 59
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-50 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none transform translate-y-1 group-hover:translate-y-0 z-22",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2.5 mb-2 pb-2 border-b border-slate-100 dark:border-slate-700/60",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                                lineNumber: 34,
                                                columnNumber: 849
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                            lineNumber: 34,
                                            columnNumber: 703
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-slate-800 dark:text-slate-100 truncate",
                                                    children: s.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                                    lineNumber: 34,
                                                    columnNumber: 905
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[10px] text-slate-500 dark:text-slate-400",
                                                    children: [
                                                        "Roll No: ",
                                                        s.rollNo
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                                    lineNumber: 34,
                                                    columnNumber: 994
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                            lineNumber: 34,
                                            columnNumber: 873
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                    lineNumber: 34,
                                    columnNumber: 599
                                }, this),
                                s.overall && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[10px] font-bold uppercase tracking-wider text-slate-400",
                                            children: "Term Attendance"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                            lineNumber: 34,
                                            columnNumber: 1163
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `text-[10px] font-bold ${isWarning ? "text-rose-500" : "text-slate-600 dark:text-slate-300"}`,
                                            children: [
                                                s.overall,
                                                " ",
                                                isWarning && "\u26A0\uFE0F"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                            lineNumber: 34,
                                            columnNumber: 1265
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                    lineNumber: 34,
                                    columnNumber: 1105
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[10px] font-bold uppercase tracking-wider text-slate-400",
                                            children: "Current Status"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                            lineNumber: 34,
                                            columnNumber: 1483
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `text-[10px] font-bold px-2 py-0.5 rounded-md ${s.status === "present" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" : s.status === "absent" ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400" : s.status === "late" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
                                            style: {
                                                display: "flex"
                                            },
                                            children: meta.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                            lineNumber: 34,
                                            columnNumber: 1584
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                    lineNumber: 34,
                                    columnNumber: 1432
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-white dark:border-t-slate-800"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                                    lineNumber: 36,
                                    columnNumber: 43
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                            lineNumber: 34,
                            columnNumber: 255
                        }, this)
                    ]
                }, s.id, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
                    lineNumber: 32,
                    columnNumber: 16
                }, this);
            }
        }["SeatGrid[students.map()]"]);
        $[1] = onCycle;
        $[2] = query;
        $[3] = students;
        $[4] = t2;
        $[5] = t3;
    } else {
        t2 = $[4];
        t3 = $[5];
    }
    let t4;
    if ($[6] !== t2 || $[7] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            children: t3
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx",
            lineNumber: 50,
            columnNumber: 10
        }, this);
        $[6] = t2;
        $[7] = t3;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    return t4;
}
_c = SeatGrid;
var _c;
__turbopack_context__.k.register(_c, "SeatGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AttendanceSummaryPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function AttendanceSummaryPanel(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(72);
    if ($[0] !== "275f57b6b3b8565a687fe1bf0267c97658aa5bd2a395697a3899322afeb8ea8c") {
        for(let $i = 0; $i < 72; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "275f57b6b3b8565a687fe1bf0267c97658aa5bd2a395697a3899322afeb8ea8c";
    }
    const { students, onSave, saved } = t0;
    const [isConfirming, setIsConfirming] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [animatedDash, setAnimatedDash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const total = students.length;
    let t1;
    if ($[1] !== students) {
        t1 = students.filter(_AttendanceSummaryPanelStudentsFilter);
        $[1] = students;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const present = t1.length;
    let t2;
    if ($[3] !== students) {
        t2 = students.filter(_AttendanceSummaryPanelStudentsFilter2);
        $[3] = students;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const absent = t2.length;
    let t3;
    if ($[5] !== students) {
        t3 = students.filter(_AttendanceSummaryPanelStudentsFilter3);
        $[5] = students;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const late = t3.length;
    const notMarked = total - present - absent - late;
    const pct = total ? Math.round(present / total * 1000) / 10 : 0;
    const circumference = 2 * Math.PI * 46;
    const targetDash = pct / 100 * circumference;
    const absentList = students.filter(_AttendanceSummaryPanelStudentsFilter4);
    let t4;
    let t5;
    if ($[7] !== targetDash) {
        t4 = ({
            "AttendanceSummaryPanel[useEffect()]": ()=>{
                setMounted(true);
                const timeout = setTimeout({
                    "AttendanceSummaryPanel[useEffect() > setTimeout()]": ()=>{
                        setAnimatedDash(targetDash);
                    }
                }["AttendanceSummaryPanel[useEffect() > setTimeout()]"], 150);
                return ()=>clearTimeout(timeout);
            }
        })["AttendanceSummaryPanel[useEffect()]"];
        t5 = [
            targetDash
        ];
        $[7] = targetDash;
        $[8] = t4;
        $[9] = t5;
    } else {
        t4 = $[8];
        t5 = $[9];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t4, t5);
    let t6;
    if ($[10] !== onSave) {
        t6 = ({
            "AttendanceSummaryPanel[handleConfirmSave]": ()=>{
                onSave();
                setIsConfirming(false);
            }
        })["AttendanceSummaryPanel[handleConfirmSave]"];
        $[10] = onSave;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    const handleConfirmSave = t6;
    const t7 = "space-y-4";
    let t8;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm font-display font-semibold text-foreground mb-4",
            children: "Attendance Summary"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 94,
            columnNumber: 10
        }, this);
        $[12] = t8;
    } else {
        t8 = $[12];
    }
    let t9;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "60",
            cy: "60",
            r: "46",
            fill: "none",
            stroke: "var(--border)",
            strokeWidth: "10"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 101,
            columnNumber: 10
        }, this);
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    const t10 = `${animatedDash} ${circumference}`;
    let t11;
    if ($[14] !== t10) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "60",
            cy: "60",
            r: "46",
            fill: "none",
            stroke: "#10b981",
            strokeWidth: "10",
            strokeDasharray: t10,
            strokeLinecap: "round",
            transform: "rotate(-90 60 60)",
            className: "transition-all duration-1000 ease-out"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 109,
            columnNumber: 11
        }, this);
        $[14] = t10;
        $[15] = t11;
    } else {
        t11 = $[15];
    }
    let t12;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            fontSize: 20,
            fontWeight: 700
        };
        $[16] = t12;
    } else {
        t12 = $[16];
    }
    let t13;
    if ($[17] !== pct) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
            x: "60",
            y: "56",
            textAnchor: "middle",
            className: "fill-foreground",
            style: t12,
            children: [
                pct,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 127,
            columnNumber: 11
        }, this);
        $[17] = pct;
        $[18] = t13;
    } else {
        t13 = $[18];
    }
    let t14;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
            x: "60",
            y: "74",
            textAnchor: "middle",
            className: "fill-slate-400",
            style: {
                fontSize: 10
            },
            children: "Present"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        $[19] = t14;
    } else {
        t14 = $[19];
    }
    let t15;
    if ($[20] !== t11 || $[21] !== t13) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: "120",
                height: "120",
                viewBox: "0 0 120 120",
                children: [
                    t9,
                    t11,
                    t13,
                    t14
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
                lineNumber: 144,
                columnNumber: 61
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 144,
            columnNumber: 11
        }, this);
        $[20] = t11;
        $[21] = t13;
        $[22] = t15;
    } else {
        t15 = $[22];
    }
    const t16 = total ? Math.round(present / total * 1000) / 10 : 0;
    let t17;
    if ($[23] !== present || $[24] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
            color: "#10b981",
            label: "Present",
            value: present,
            pct: t16
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 154,
            columnNumber: 11
        }, this);
        $[23] = present;
        $[24] = t16;
        $[25] = t17;
    } else {
        t17 = $[25];
    }
    const t18 = total ? Math.round(absent / total * 1000) / 10 : 0;
    let t19;
    if ($[26] !== absent || $[27] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
            color: "#ef4444",
            label: "Absent",
            value: absent,
            pct: t18
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 164,
            columnNumber: 11
        }, this);
        $[26] = absent;
        $[27] = t18;
        $[28] = t19;
    } else {
        t19 = $[28];
    }
    const t20 = total ? Math.round(late / total * 1000) / 10 : 0;
    let t21;
    if ($[29] !== late || $[30] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
            color: "#f59e0b",
            label: "Late",
            value: late,
            pct: t20
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 174,
            columnNumber: 11
        }, this);
        $[29] = late;
        $[30] = t20;
        $[31] = t21;
    } else {
        t21 = $[31];
    }
    const t22 = total ? Math.round(notMarked / total * 1000) / 10 : 0;
    let t23;
    if ($[32] !== notMarked || $[33] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
            color: "#cbd5e1",
            label: "Not Marked",
            value: notMarked,
            pct: t22
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 184,
            columnNumber: 11
        }, this);
        $[32] = notMarked;
        $[33] = t22;
        $[34] = t23;
    } else {
        t23 = $[34];
    }
    let t24;
    if ($[35] !== t17 || $[36] !== t19 || $[37] !== t21 || $[38] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-4 space-y-2 text-sm overflow-hidden",
            children: [
                t17,
                t19,
                t21,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 193,
            columnNumber: 11
        }, this);
        $[35] = t17;
        $[36] = t19;
        $[37] = t21;
        $[38] = t23;
        $[39] = t24;
    } else {
        t24 = $[39];
    }
    let t25;
    if ($[40] !== t15 || $[41] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dashboard-card p-5",
            children: [
                t8,
                t15,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 204,
            columnNumber: 11
        }, this);
        $[40] = t15;
        $[41] = t24;
        $[42] = t25;
    } else {
        t25 = $[42];
    }
    const t26 = "dashboard-card p-5";
    let t27;
    if ($[43] !== absent) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm font-display font-semibold text-foreground mb-3",
            children: [
                "Absent Students (",
                absent,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 214,
            columnNumber: 11
        }, this);
        $[43] = absent;
        $[44] = t27;
    } else {
        t27 = $[44];
    }
    const t28 = "space-y-1.5 max-h-48 overflow-y-auto overflow-x-hidden p-1";
    const t29 = absentList.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "text-xs text-slate-400 dark:text-slate-500 transition-opacity duration-300",
        children: "No absentees marked yet."
    }, void 0, false, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
        lineNumber: 221,
        columnNumber: 42
    }, this);
    let t30;
    if ($[45] !== mounted) {
        t30 = ({
            "AttendanceSummaryPanel[absentList.map()]": (s_3, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `flex items-center gap-2 text-xs transition-all duration-500 ease-out transform ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`,
                    style: {
                        transitionDelay: `${index * 50}ms`
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "h-5 w-5 rounded-full bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold shrink-0",
                            children: s_3.rollNo
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
                            lineNumber: 227,
                            columnNumber: 10
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-slate-700 dark:text-slate-300 font-medium truncate",
                            children: s_3.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
                            lineNumber: 227,
                            columnNumber: 184
                        }, this)
                    ]
                }, s_3.id, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
                    lineNumber: 225,
                    columnNumber: 67
                }, this)
        })["AttendanceSummaryPanel[absentList.map()]"];
        $[45] = mounted;
        $[46] = t30;
    } else {
        t30 = $[46];
    }
    const t31 = absentList.map(t30);
    let t32;
    if ($[47] !== t29 || $[48] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t28,
            children: [
                t29,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 237,
            columnNumber: 11
        }, this);
        $[47] = t29;
        $[48] = t31;
        $[49] = t32;
    } else {
        t32 = $[49];
    }
    let t33;
    if ($[50] !== t27 || $[51] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t26,
            children: [
                t27,
                t32
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 246,
            columnNumber: 11
        }, this);
        $[50] = t27;
        $[51] = t32;
        $[52] = t33;
    } else {
        t33 = $[52];
    }
    const t34 = `absolute inset-0 transition-all duration-300 ease-in-out ${isConfirming ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"}`;
    let t35;
    if ($[53] === Symbol.for("react.memo_cache_sentinel")) {
        t35 = ({
            "AttendanceSummaryPanel[<button>.onClick]": ()=>setIsConfirming(true)
        })["AttendanceSummaryPanel[<button>.onClick]"];
        $[53] = t35;
    } else {
        t35 = $[53];
    }
    const t36 = saved ? "Saved \u2713" : "Save Attendance";
    let t37;
    if ($[54] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t35,
            className: "btn-pill-primary w-full h-full text-sm flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-shadow",
            children: t36
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 266,
            columnNumber: 11
        }, this);
        $[54] = t36;
        $[55] = t37;
    } else {
        t37 = $[55];
    }
    let t38;
    if ($[56] !== t34 || $[57] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t34,
            children: t37
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 274,
            columnNumber: 11
        }, this);
        $[56] = t34;
        $[57] = t37;
        $[58] = t38;
    } else {
        t38 = $[58];
    }
    const t39 = `absolute inset-0 flex gap-3 transition-all duration-300 ease-in-out ${isConfirming ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`;
    let t40;
    if ($[59] === Symbol.for("react.memo_cache_sentinel")) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "AttendanceSummaryPanel[<button>.onClick]": ()=>setIsConfirming(false)
            }["AttendanceSummaryPanel[<button>.onClick]"],
            className: "w-full h-full text-sm flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors",
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 284,
            columnNumber: 11
        }, this);
        $[59] = t40;
    } else {
        t40 = $[59];
    }
    let t41;
    if ($[60] !== handleConfirmSave) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleConfirmSave,
            className: "btn-pill-primary w-full h-full text-sm flex items-center justify-center shadow-sm hover:shadow-md transition-shadow",
            children: "Confirm"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 293,
            columnNumber: 11
        }, this);
        $[60] = handleConfirmSave;
        $[61] = t41;
    } else {
        t41 = $[61];
    }
    let t42;
    if ($[62] !== t39 || $[63] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t39,
            children: [
                t40,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 301,
            columnNumber: 11
        }, this);
        $[62] = t39;
        $[63] = t41;
        $[64] = t42;
    } else {
        t42 = $[64];
    }
    let t43;
    if ($[65] !== t38 || $[66] !== t42) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative h-12 w-full",
            children: [
                t38,
                t42
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 310,
            columnNumber: 11
        }, this);
        $[65] = t38;
        $[66] = t42;
        $[67] = t43;
    } else {
        t43 = $[67];
    }
    let t44;
    if ($[68] !== t25 || $[69] !== t33 || $[70] !== t43) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t7,
            children: [
                t25,
                t33,
                t43
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 319,
            columnNumber: 11
        }, this);
        $[68] = t25;
        $[69] = t33;
        $[70] = t43;
        $[71] = t44;
    } else {
        t44 = $[71];
    }
    return t44;
}
_s(AttendanceSummaryPanel, "ip0C3wOFr4DnrcNQ0tZ9qhxHUeg=");
_c = AttendanceSummaryPanel;
function _AttendanceSummaryPanelStudentsFilter4(s_2) {
    return s_2.status === "absent";
}
function _AttendanceSummaryPanelStudentsFilter3(s_1) {
    return s_1.status === "late";
}
function _AttendanceSummaryPanelStudentsFilter2(s_0) {
    return s_0.status === "absent";
}
function _AttendanceSummaryPanelStudentsFilter(s) {
    return s.status === "present";
}
function Row(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(14);
    if ($[0] !== "275f57b6b3b8565a687fe1bf0267c97658aa5bd2a395697a3899322afeb8ea8c") {
        for(let $i = 0; $i < 14; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "275f57b6b3b8565a687fe1bf0267c97658aa5bd2a395697a3899322afeb8ea8c";
    }
    const { color, label, value, pct } = t0;
    let t1;
    if ($[1] !== color) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "h-2 w-2 rounded-full shrink-0",
            style: {
                background: color
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 357,
            columnNumber: 10
        }, this);
        $[1] = color;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== label) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-slate-600 dark:text-slate-300 flex-1",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 367,
            columnNumber: 10
        }, this);
        $[3] = label;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== value) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-semibold text-foreground",
            children: value
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 375,
            columnNumber: 10
        }, this);
        $[5] = value;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] !== pct) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-slate-400 dark:text-slate-500 text-xs w-10 text-right",
            children: [
                pct,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 383,
            columnNumber: 10
        }, this);
        $[7] = pct;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== t1 || $[10] !== t2 || $[11] !== t3 || $[12] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2",
            children: [
                t1,
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx",
            lineNumber: 391,
            columnNumber: 10
        }, this);
        $[9] = t1;
        $[10] = t2;
        $[11] = t3;
        $[12] = t4;
        $[13] = t5;
    } else {
        t5 = $[13];
    }
    return t5;
}
_c1 = Row;
var _c, _c1;
__turbopack_context__.k.register(_c, "AttendanceSummaryPanel");
__turbopack_context__.k.register(_c1, "Row");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/useAttendanceStore.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAttendanceStore",
    ()=>useAttendanceStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
"use client";
;
;
const BASE = ("TURBOPACK compile-time truthy", 1) ? `${"TURBOPACK compile-time value", "http://localhost:5000"}/api` : "TURBOPACK unreachable";
async function apiGet(path, params) {
    const url = new URL(`${BASE}${path}`, ("TURBOPACK compile-time truthy", 1) ? window.location.origin : "TURBOPACK unreachable");
    if (params) {
        Object.entries(params).forEach(([k, v])=>{
            if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
        });
    }
    const res = await fetch(url.toString(), {
        credentials: "include"
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
        throw new Error(json.message || "Request failed");
    }
    return json.data;
}
const useAttendanceStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        // --- Student self-service ---
        studentHistory: null,
        isLoadingStudentHistory: false,
        fetchMyAttendance: async (params)=>{
            set({
                isLoadingStudentHistory: true
            });
            try {
                const data = await apiGet("/attendance/mine", params);
                set({
                    studentHistory: data,
                    isLoadingStudentHistory: false
                });
                return data;
            } catch (err) {
                set({
                    isLoadingStudentHistory: false
                });
                throw err;
            }
        },
        // --- Any role: history for a specific student by slug ---
        selectedStudentHistory: null,
        isLoadingSelectedStudentHistory: false,
        fetchStudentHistory: async (slug, params)=>{
            set({
                isLoadingSelectedStudentHistory: true
            });
            try {
                const data = await apiGet(`/attendance/student/${slug}`, params);
                set({
                    selectedStudentHistory: data,
                    isLoadingSelectedStudentHistory: false
                });
                return data;
            } catch (err) {
                set({
                    isLoadingSelectedStudentHistory: false
                });
                throw err;
            }
        },
        clearSelectedStudentHistory: ()=>set({
                selectedStudentHistory: null
            }),
        // --- Principal: school-wide ---
        schoolTrend: null,
        fetchSchoolTrend: async (params)=>{
            const data = await apiGet("/attendance/school-trend", params);
            set({
                schoolTrend: data.trend ?? data
            });
            return data;
        },
        schoolStats: null,
        fetchSchoolStats: async ()=>{
            const data = await apiGet("/attendance/school-stats");
            set({
                schoolStats: data
            });
            return data;
        },
        // --- Principal: sections directory ---
        sections: [],
        isLoadingSections: false,
        fetchSchoolSections: async ()=>{
            set({
                isLoadingSections: true
            });
            try {
                const data = await apiGet("/attendance/sections");
                set({
                    sections: data.sections ?? [],
                    isLoadingSections: false
                });
                return data.sections;
            } catch (err) {
                set({
                    isLoadingSections: false
                });
                throw err;
            }
        },
        // --- Principal + Teacher: roster for one section ---
        sectionRoster: null,
        isLoadingSectionRoster: false,
        fetchSectionRoster: async (sectionId)=>{
            set({
                isLoadingSectionRoster: true
            });
            try {
                const data = await apiGet(`/attendance/sections/${sectionId}/roster`);
                set({
                    sectionRoster: data,
                    isLoadingSectionRoster: false
                });
                return data;
            } catch (err) {
                set({
                    isLoadingSectionRoster: false
                });
                throw err;
            }
        },
        clearSectionRoster: ()=>set({
                sectionRoster: null
            }),
        // --- Teacher: their own sections + today's per-section summary ---
        myTodaySummaries: [],
        fetchMyTodaySummaries: async ()=>{
            const data = await apiGet("/attendance/today-summaries");
            set({
                myTodaySummaries: data.summaries ?? []
            });
            return data.summaries;
        },
        // --- Shared: section-day summary for a specific date ---
        sectionDaySummary: null,
        fetchSectionDaySummary: async (sectionId, date)=>{
            const data = await apiGet("/attendance/section-summary", {
                sectionId,
                date
            });
            set({
                sectionDaySummary: data
            });
            return data;
        },
        // --- Teacher: attendance marking (assignments → roster → save) ---
        // Backs TeacherTakeAttendance. Uses the shared `api` client (not the local
        // apiGet helper) so it reuses the exact /api/teacher endpoints and cookie
        // handling. Endpoints are TEACHER-only server-side.
        myAssignments: [],
        assignmentsLoading: true,
        // not the "you have no classes" empty state, before fetchMyAssignments runs.
        fetchMyAssignments: async ()=>{
            set({
                assignmentsLoading: true
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyAssignments();
                const assignments = res?.data?.assignments ?? [];
                set({
                    myAssignments: assignments,
                    assignmentsLoading: false
                });
                return assignments;
            } catch (err) {
                set({
                    myAssignments: [],
                    assignmentsLoading: false
                });
                throw err;
            }
        },
        // Roster for the currently-selected slot. `rosterSlot` is remembered here so
        // saveRoster() can be called with no args (the component keeps section/
        // subject/period/date in local state and only passes them via fetchRoster).
        roster: [],
        rosterLoading: false,
        rosterError: null,
        rosterSlot: null,
        fetchRoster: async ({ sectionId, subject, period, date })=>{
            set({
                rosterLoading: true,
                rosterError: null
            });
            try {
                const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getAttendanceRoster({
                    sectionId,
                    subject,
                    period,
                    date
                });
                const roster = res?.data?.roster ?? [];
                set({
                    roster,
                    rosterSlot: {
                        sectionId,
                        subject,
                        period,
                        date
                    },
                    rosterLoading: false
                });
                return roster;
            } catch (err) {
                set({
                    roster: [],
                    rosterLoading: false,
                    rosterError: err?.message || "Failed to load roster."
                });
            }
        },
        setLocalStatus: (studentId, status)=>set((state)=>({
                    roster: state.roster.map((r)=>r.studentId === studentId ? {
                            ...r,
                            status
                        } : r)
                })),
        setAllLocalStatus: (status)=>set((state)=>({
                    roster: state.roster.map((r)=>({
                            ...r,
                            status
                        }))
                })),
        saving: false,
        saveRoster: async ()=>{
            const { roster, rosterSlot } = get();
            if (!rosterSlot) {
                return {
                    success: false,
                    message: "No section selected."
                };
            }
            // Only persist students who were actually marked. "not-marked" rows are
            // excluded so they don't inflate the denominator of each student's
            // term-to-date attendance % (the backend counts every stored row).
            const marks = roster.filter((r)=>r.status && r.status !== "not-marked").map((r)=>({
                    studentId: r.studentId,
                    status: r.status
                }));
            if (marks.length === 0) {
                return {
                    success: false,
                    message: "Mark at least one student before saving."
                };
            }
            set({
                saving: true
            });
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].markAttendance({
                    ...rosterSlot,
                    marks
                });
                set({
                    saving: false
                });
                return {
                    success: true
                };
            } catch (err) {
                set({
                    saving: false
                });
                return {
                    success: false,
                    message: err?.message || "Failed to save attendance."
                };
            }
        }
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TeacherTakeAttendance
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Attendancetoolbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Attendancetoolbar.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Bulkactionsbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Bulkactionsbar.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Seatgrid$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Seatgrid.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Attendancesummarypanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Attendancesummarypanel.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAttendanceStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/attendance.utils.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function TeacherTakeAttendance() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(75);
    if ($[0] !== "dcc0d02bd42892ccb16277009f4e372913055c45d42f699fd768556bc7edea58") {
        for(let $i = 0; $i < 75; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "dcc0d02bd42892ccb16277009f4e372913055c45d42f699fd768556bc7edea58";
    }
    const { myAssignments, assignmentsLoading, fetchMyAssignments, roster, rosterLoading, rosterError, fetchRoster, setLocalStatus, setAllLocalStatus, saveRoster, saving } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])();
    let t0;
    if ($[1] !== myAssignments) {
        const seen = new Map();
        for (const a of myAssignments){
            const sec = a.sectionId;
            if (sec && !seen.has(sec._id)) {
                seen.set(sec._id, {
                    value: sec._id,
                    class: sec.gradeClass,
                    section: sec.section
                });
            }
        }
        t0 = Array.from(seen.values());
        $[1] = myAssignments;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const sectionOptions = t0;
    const [sectionId, setSectionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [subject, setSubject] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [date, setDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(_TeacherTakeAttendanceUseState);
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PERIODS"][0]);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [saveError, setSaveError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t1;
    if ($[3] !== myAssignments || $[4] !== sectionId) {
        let t2;
        if ($[6] !== sectionId) {
            t2 = ({
                "TeacherTakeAttendance[myAssignments.find()]": (a_0)=>a_0.sectionId?._id === sectionId
            })["TeacherTakeAttendance[myAssignments.find()]"];
            $[6] = sectionId;
            $[7] = t2;
        } else {
            t2 = $[7];
        }
        t1 = myAssignments.find(t2);
        $[3] = myAssignments;
        $[4] = sectionId;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    const match = t1;
    let t2;
    if ($[8] !== match) {
        t2 = match ? match.subjects : [];
        $[8] = match;
        $[9] = t2;
    } else {
        t2 = $[9];
    }
    const subjectOptions = t2;
    let t3;
    let t4;
    if ($[10] !== fetchMyAssignments) {
        t3 = ({
            "TeacherTakeAttendance[useEffect()]": ()=>{
                fetchMyAssignments();
            }
        })["TeacherTakeAttendance[useEffect()]"];
        t4 = [
            fetchMyAssignments
        ];
        $[10] = fetchMyAssignments;
        $[11] = t3;
        $[12] = t4;
    } else {
        t3 = $[11];
        t4 = $[12];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t3, t4);
    let t5;
    let t6;
    if ($[13] !== sectionId || $[14] !== sectionOptions) {
        t5 = ({
            "TeacherTakeAttendance[useEffect()]": ()=>{
                if (!sectionId && sectionOptions.length > 0) {
                    setSectionId(sectionOptions[0].value);
                }
            }
        })["TeacherTakeAttendance[useEffect()]"];
        t6 = [
            sectionOptions,
            sectionId
        ];
        $[13] = sectionId;
        $[14] = sectionOptions;
        $[15] = t5;
        $[16] = t6;
    } else {
        t5 = $[15];
        t6 = $[16];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t5, t6);
    let t7;
    let t8;
    if ($[17] !== subject || $[18] !== subjectOptions) {
        t7 = ({
            "TeacherTakeAttendance[useEffect()]": ()=>{
                if (subjectOptions.length > 0 && !subjectOptions.includes(subject)) {
                    setSubject(subjectOptions[0]);
                }
            }
        })["TeacherTakeAttendance[useEffect()]"];
        t8 = [
            subjectOptions,
            subject
        ];
        $[17] = subject;
        $[18] = subjectOptions;
        $[19] = t7;
        $[20] = t8;
    } else {
        t7 = $[19];
        t8 = $[20];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t7, t8);
    let t10;
    let t9;
    if ($[21] !== date || $[22] !== fetchRoster || $[23] !== period || $[24] !== sectionId || $[25] !== subject) {
        t9 = ({
            "TeacherTakeAttendance[useEffect()]": ()=>{
                if (sectionId && subject && period && date) {
                    fetchRoster({
                        sectionId,
                        subject,
                        period,
                        date
                    });
                    setSaved(false);
                }
            }
        })["TeacherTakeAttendance[useEffect()]"];
        t10 = [
            sectionId,
            subject,
            period,
            date,
            fetchRoster
        ];
        $[21] = date;
        $[22] = fetchRoster;
        $[23] = period;
        $[24] = sectionId;
        $[25] = subject;
        $[26] = t10;
        $[27] = t9;
    } else {
        t10 = $[26];
        t9 = $[27];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t9, t10);
    let t11;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = function changeSection(val) {
            setSectionId(val);
            setSaved(false);
        };
        $[28] = t11;
    } else {
        t11 = $[28];
    }
    const changeSection = t11;
    let t12;
    if ($[29] !== roster || $[30] !== setLocalStatus) {
        t12 = function cycleStatus(studentId) {
            const current = roster.find({
                "TeacherTakeAttendance[cycleStatus > roster.find()]": (r)=>r.studentId === studentId
            }["TeacherTakeAttendance[cycleStatus > roster.find()]"])?.status || "not-marked";
            const cycle = [
                "not-marked",
                "present",
                "absent",
                "late"
            ];
            const next = cycle[(cycle.indexOf(current) + 1) % cycle.length];
            setLocalStatus(studentId, next);
            setSaved(false);
        };
        $[29] = roster;
        $[30] = setLocalStatus;
        $[31] = t12;
    } else {
        t12 = $[31];
    }
    const cycleStatus = t12;
    let t13;
    if ($[32] !== setAllLocalStatus) {
        t13 = function markAll(status) {
            setAllLocalStatus(status);
            setSaved(false);
        };
        $[32] = setAllLocalStatus;
        $[33] = t13;
    } else {
        t13 = $[33];
    }
    const markAll = t13;
    let t14;
    if ($[34] !== setAllLocalStatus) {
        t14 = function clearAll() {
            setAllLocalStatus("not-marked");
            setSaved(false);
        };
        $[34] = setAllLocalStatus;
        $[35] = t14;
    } else {
        t14 = $[35];
    }
    const clearAll = t14;
    let t15;
    if ($[36] !== saveRoster) {
        t15 = async function handleSave() {
            setSaveError("");
            const result = await saveRoster();
            if (result.success) {
                setSaved(true);
                setTimeout({
                    "TeacherTakeAttendance[handleSave > setTimeout()]": ()=>setSaved(false)
                }["TeacherTakeAttendance[handleSave > setTimeout()]"], 2000);
            } else {
                setSaveError(result.message || "Failed to save attendance.");
            }
        };
        $[36] = saveRoster;
        $[37] = t15;
    } else {
        t15 = $[37];
    }
    const handleSave = t15;
    let t16;
    if ($[38] !== roster) {
        t16 = [
            ...roster
        ].sort(_TeacherTakeAttendanceAnonymous).map(_TeacherTakeAttendanceAnonymous2);
        $[38] = roster;
        $[39] = t16;
    } else {
        t16 = $[39];
    }
    const studentsForGrid = t16;
    if (assignmentsLoading && sectionOptions.length === 0) {
        let t17;
        if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-slate-500",
                children: "Loading your class assignments…"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
                lineNumber: 259,
                columnNumber: 13
            }, this);
            $[40] = t17;
        } else {
            t17 = $[40];
        }
        return t17;
    }
    if (!assignmentsLoading && sectionOptions.length === 0) {
        let t17;
        if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dashboard-card p-6 text-sm text-slate-500 dark:text-slate-400",
                children: "You haven't been assigned to any class yet. Contact your school administrator."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
                lineNumber: 269,
                columnNumber: 13
            }, this);
            $[41] = t17;
        } else {
            t17 = $[41];
        }
        return t17;
    }
    let t17;
    if ($[42] !== date || $[43] !== period || $[44] !== sectionId || $[45] !== sectionOptions || $[46] !== subject || $[47] !== subjectOptions) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Attendancetoolbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            section: sectionId,
            setSection: changeSection,
            subject: subject,
            setSubject: setSubject,
            date: date,
            setDate: setDate,
            period: period,
            setPeriod: setPeriod,
            classOptionsOverride: sectionOptions,
            subjectOptionsOverride: subjectOptions
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 278,
            columnNumber: 11
        }, this);
        $[42] = date;
        $[43] = period;
        $[44] = sectionId;
        $[45] = sectionOptions;
        $[46] = subject;
        $[47] = subjectOptions;
        $[48] = t17;
    } else {
        t17 = $[48];
    }
    let t18;
    if ($[49] !== saveError) {
        t18 = saveError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300",
            children: saveError
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 291,
            columnNumber: 24
        }, this);
        $[49] = saveError;
        $[50] = t18;
    } else {
        t18 = $[50];
    }
    let t19;
    if ($[51] !== clearAll || $[52] !== markAll || $[53] !== query) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Bulkactionsbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            onMarkAll: markAll,
            onClearAll: clearAll,
            query: query,
            setQuery: setQuery
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 299,
            columnNumber: 11
        }, this);
        $[51] = clearAll;
        $[52] = markAll;
        $[53] = query;
        $[54] = t19;
    } else {
        t19 = $[54];
    }
    let t20;
    if ($[55] !== cycleStatus || $[56] !== query || $[57] !== rosterError || $[58] !== rosterLoading || $[59] !== studentsForGrid) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dashboard-card",
            children: rosterLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-slate-500 p-6",
                children: "Loading roster…"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
                lineNumber: 309,
                columnNumber: 60
            }, this) : rosterError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-rose-500 p-6",
                children: rosterError
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
                lineNumber: 309,
                columnNumber: 138
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Seatgrid$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                students: studentsForGrid,
                onCycle: cycleStatus,
                query: query
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
                lineNumber: 309,
                columnNumber: 199
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 309,
            columnNumber: 11
        }, this);
        $[55] = cycleStatus;
        $[56] = query;
        $[57] = rosterError;
        $[58] = rosterLoading;
        $[59] = studentsForGrid;
        $[60] = t20;
    } else {
        t20 = $[60];
    }
    let t21;
    if ($[61] !== t19 || $[62] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                t19,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 321,
            columnNumber: 11
        }, this);
        $[61] = t19;
        $[62] = t20;
        $[63] = t21;
    } else {
        t21 = $[63];
    }
    const t22 = saved || saving;
    let t23;
    if ($[64] !== handleSave || $[65] !== studentsForGrid || $[66] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Attendancesummarypanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            students: studentsForGrid,
            onSave: handleSave,
            saved: t22
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 331,
            columnNumber: 11
        }, this);
        $[64] = handleSave;
        $[65] = studentsForGrid;
        $[66] = t22;
        $[67] = t23;
    } else {
        t23 = $[67];
    }
    let t24;
    if ($[68] !== t21 || $[69] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-2 items-start",
            children: [
                t21,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 341,
            columnNumber: 11
        }, this);
        $[68] = t21;
        $[69] = t23;
        $[70] = t24;
    } else {
        t24 = $[70];
    }
    let t25;
    if ($[71] !== t17 || $[72] !== t18 || $[73] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                t17,
                t18,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx",
            lineNumber: 350,
            columnNumber: 11
        }, this);
        $[71] = t17;
        $[72] = t18;
        $[73] = t24;
        $[74] = t25;
    } else {
        t25 = $[74];
    }
    return t25;
}
_s(TeacherTakeAttendance, "YiB4itno0fNVD/H3JedHKBqm82U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"]
    ];
});
_c = TeacherTakeAttendance;
function _TeacherTakeAttendanceAnonymous2(r_0) {
    return {
        id: r_0.studentId,
        rollNo: r_0.rollNumber,
        name: r_0.name,
        status: r_0.status,
        overall: `${r_0.overallAttendancePct}%`
    };
}
function _TeacherTakeAttendanceAnonymous(a_1, b) {
    return String(a_1.rollNumber ?? "").localeCompare(String(b.rollNumber ?? ""), undefined, {
        numeric: true
    });
}
function _TeacherTakeAttendanceUseState() {
    return new Date().toISOString().split("T")[0];
}
var _c;
__turbopack_context__.k.register(_c, "TeacherTakeAttendance");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeaveInbox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.mjs [app-client] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/inbox.mjs [app-client] (ecmascript) <export default as Inbox>");
"use client";
;
;
;
;
function LeaveInbox(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(49);
    if ($[0] !== "48434ff2d832a11a5bf49e616fc8b0fe1c746b6ad68278d0997f79a32af6b87d") {
        for(let $i = 0; $i < 49; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "48434ff2d832a11a5bf49e616fc8b0fe1c746b6ad68278d0997f79a32af6b87d";
    }
    const { title, subtitle, requests, onApprove, onDeny } = t0;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[1] !== onApprove || $[2] !== onDeny || $[3] !== requests || $[4] !== subtitle || $[5] !== title) {
        const pending = requests.filter(_LeaveInboxRequestsFilter);
        const history = requests.filter(_LeaveInboxRequestsFilter2);
        t7 = "dashboard-card overflow-hidden flex flex-col lg:flex-row";
        if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
            t8 = {
                display: "flex",
                gap: "20px"
            };
            $[15] = t8;
        } else {
            t8 = $[15];
        }
        let t10;
        if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__["Inbox"], {
                size: 18,
                className: "text-indigo-500"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 45,
                columnNumber: 13
            }, this);
            $[16] = t10;
        } else {
            t10 = $[16];
        }
        let t11;
        if ($[17] !== title) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-base font-display font-bold text-foreground flex items-center gap-2",
                children: [
                    t10,
                    title
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 52,
                columnNumber: 13
            }, this);
            $[17] = title;
            $[18] = t11;
        } else {
            t11 = $[18];
        }
        let t12;
        if ($[19] !== subtitle) {
            t12 = subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs text-slate-400 dark:text-slate-500 mt-1",
                children: subtitle
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 60,
                columnNumber: 25
            }, this);
            $[19] = subtitle;
            $[20] = t12;
        } else {
            t12 = $[20];
        }
        let t13;
        if ($[21] !== t11 || $[22] !== t12) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t11,
                    t12
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 68,
                columnNumber: 13
            }, this);
            $[21] = t11;
            $[22] = t12;
            $[23] = t13;
        } else {
            t13 = $[23];
        }
        const t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50",
            children: [
                t13,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 uppercase tracking-wider",
                    children: [
                        pending.length,
                        " Pending"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 75,
                    columnNumber: 161
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
            lineNumber: 75,
            columnNumber: 17
        }, this);
        const t15 = pending.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center py-12 text-center h-full",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mb-3",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                        size: 24,
                        strokeWidth: 2.5
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                        lineNumber: 76,
                        columnNumber: 257
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 76,
                    columnNumber: 125
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm font-bold text-slate-700 dark:text-slate-300",
                    children: "All caught up!"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 76,
                    columnNumber: 307
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-slate-500 mt-1",
                    children: "No pending leave requests to review."
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 76,
                    columnNumber: 393
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
            lineNumber: 76,
            columnNumber: 41
        }, this);
        let t16;
        if ($[24] !== onApprove || $[25] !== onDeny) {
            t16 = ({
                "LeaveInbox[pending.map()]": (r_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-start mb-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-bold text-slate-800 dark:text-slate-100",
                                            children: [
                                                r_1.name,
                                                r_1.section ? ` • ${r_1.section}` : ""
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                            lineNumber: 80,
                                            columnNumber: 268
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                    size: 12,
                                                    className: "text-indigo-400"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                                    lineNumber: 80,
                                                    columnNumber: 495
                                                }, this),
                                                " ",
                                                r_1.from,
                                                r_1.to && r_1.to !== r_1.from ? ` – ${r_1.to}` : ""
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                            lineNumber: 80,
                                            columnNumber: 390
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                    lineNumber: 80,
                                    columnNumber: 263
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 80,
                                columnNumber: 208
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800 mb-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-medium text-slate-600 dark:text-slate-400 leading-relaxed",
                                    children: [
                                        '"',
                                        r_1.reason,
                                        '"'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                    lineNumber: 80,
                                    columnNumber: 741
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 80,
                                columnNumber: 625
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "LeaveInbox[pending.map() > <button>.onClick]": ()=>onApprove(r_1.id)
                                        }["LeaveInbox[pending.map() > <button>.onClick]"],
                                        className: "flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm shadow-indigo-500/20",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                size: 16,
                                                strokeWidth: 2.5
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                                lineNumber: 82,
                                                columnNumber: 265
                                            }, this),
                                            " Approve"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                        lineNumber: 80,
                                        columnNumber: 879
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "LeaveInbox[pending.map() > <button>.onClick]": ()=>onDeny(r_1.id)
                                        }["LeaveInbox[pending.map() > <button>.onClick]"],
                                        className: "flex-1 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 16,
                                                strokeWidth: 2.5
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                                lineNumber: 84,
                                                columnNumber: 312
                                            }, this),
                                            " Deny"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                        lineNumber: 82,
                                        columnNumber: 319
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 80,
                                columnNumber: 851
                            }, this)
                        ]
                    }, r_1.id, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                        lineNumber: 80,
                        columnNumber: 45
                    }, this)
            })["LeaveInbox[pending.map()]"];
            $[24] = onApprove;
            $[25] = onDeny;
            $[26] = t16;
        } else {
            t16 = $[26];
        }
        const t17 = pending.map(t16);
        let t18;
        if ($[27] !== t15 || $[28] !== t17) {
            t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-5 space-y-4 max-h-[500px] overflow-y-auto no-scrollbar",
                children: [
                    t15,
                    t17
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 95,
                columnNumber: 13
            }, this);
            $[27] = t15;
            $[28] = t17;
            $[29] = t18;
        } else {
            t18 = $[29];
        }
        if ($[30] !== t14 || $[31] !== t18) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-800 flex flex-col bg-white dark:bg-slate-900",
                children: [
                    t14,
                    t18
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 103,
                columnNumber: 12
            }, this);
            $[30] = t14;
            $[31] = t18;
            $[32] = t9;
        } else {
            t9 = $[32];
        }
        t4 = "flex-1 flex flex-col bg-slate-50/50 dark:bg-slate-900/30";
        if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
            t5 = {
                border: "1px solid #97979714"
            };
            $[33] = t5;
        } else {
            t5 = $[33];
        }
        let t19;
        if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base font-display font-bold text-foreground flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                size: 18,
                                className: "text-slate-400"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 121,
                                columnNumber: 106
                            }, this),
                            "Action History"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                        lineNumber: 121,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-slate-400 dark:text-slate-500 mt-1",
                        children: "Recently processed requests"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                        lineNumber: 121,
                        columnNumber: 170
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 121,
                columnNumber: 13
            }, this);
            $[34] = t19;
        } else {
            t19 = $[34];
        }
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between",
            children: [
                t19,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 uppercase tracking-wider border border-slate-200 dark:border-slate-700",
                    children: [
                        history.length,
                        " Processed"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 126,
                    columnNumber: 118
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
            lineNumber: 126,
            columnNumber: 10
        }, this);
        t1 = "p-5 space-y-3 max-h-[500px] overflow-y-auto no-scrollbar";
        t2 = history.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center py-12 text-center h-full",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-full flex items-center justify-center mb-3",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                        size: 24
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                        lineNumber: 128,
                        columnNumber: 242
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 128,
                    columnNumber: 118
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm font-bold text-slate-700 dark:text-slate-300",
                    children: "No history yet"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 128,
                    columnNumber: 267
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-slate-500 mt-1",
                    children: "Processed requests will appear here."
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                    lineNumber: 128,
                    columnNumber: 353
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
            lineNumber: 128,
            columnNumber: 34
        }, this);
        t3 = history.map(_LeaveInboxHistoryMap);
        $[1] = onApprove;
        $[2] = onDeny;
        $[3] = requests;
        $[4] = subtitle;
        $[5] = title;
        $[6] = t1;
        $[7] = t2;
        $[8] = t3;
        $[9] = t4;
        $[10] = t5;
        $[11] = t6;
        $[12] = t7;
        $[13] = t8;
        $[14] = t9;
    } else {
        t1 = $[6];
        t2 = $[7];
        t3 = $[8];
        t4 = $[9];
        t5 = $[10];
        t6 = $[11];
        t7 = $[12];
        t8 = $[13];
        t9 = $[14];
    }
    let t10;
    if ($[35] !== t1 || $[36] !== t2 || $[37] !== t3) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: [
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
            lineNumber: 157,
            columnNumber: 11
        }, this);
        $[35] = t1;
        $[36] = t2;
        $[37] = t3;
        $[38] = t10;
    } else {
        t10 = $[38];
    }
    let t11;
    if ($[39] !== t10 || $[40] !== t4 || $[41] !== t5 || $[42] !== t6) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t4,
            style: t5,
            children: [
                t6,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
            lineNumber: 167,
            columnNumber: 11
        }, this);
        $[39] = t10;
        $[40] = t4;
        $[41] = t5;
        $[42] = t6;
        $[43] = t11;
    } else {
        t11 = $[43];
    }
    let t12;
    if ($[44] !== t11 || $[45] !== t7 || $[46] !== t8 || $[47] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t7,
            style: t8,
            children: [
                t9,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        $[44] = t11;
        $[45] = t7;
        $[46] = t8;
        $[47] = t9;
        $[48] = t12;
    } else {
        t12 = $[48];
    }
    return t12;
}
_c = LeaveInbox;
function _LeaveInboxHistoryMap(r_2) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-sm opacity-90 hover:opacity-100 transition-opacity",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-start mb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-bold text-slate-800 dark:text-slate-200",
                                children: r_2.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 190,
                                columnNumber: 250
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                        size: 12
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                        lineNumber: 190,
                                        columnNumber: 439
                                    }, this),
                                    " ",
                                    r_2.from,
                                    " ",
                                    r_2.to && r_2.to !== r_2.from ? ` – ${r_2.to}` : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 190,
                                columnNumber: 332
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                        lineNumber: 190,
                        columnNumber: 245
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider ${r_2.status === "Approved" ? "bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20" : "bg-rose-50 text-rose-600 border border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"}`,
                        children: [
                            r_2.status === "Approved" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                size: 12,
                                strokeWidth: 2.5
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 190,
                                columnNumber: 954
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                size: 12,
                                strokeWidth: 2.5
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                                lineNumber: 190,
                                columnNumber: 1001
                            }, this),
                            r_2.status
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                        lineNumber: 190,
                        columnNumber: 536
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 190,
                columnNumber: 190
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs text-slate-500 dark:text-slate-400 italic bg-slate-50 dark:bg-slate-900/50 p-2 rounded-lg border border-slate-100 dark:border-slate-800/60 mt-3",
                children: [
                    '"',
                    r_2.reason,
                    '"'
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
                lineNumber: 190,
                columnNumber: 1066
            }, this)
        ]
    }, r_2.id, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx",
        lineNumber: 190,
        columnNumber: 10
    }, this);
}
function _LeaveInboxRequestsFilter2(r_0) {
    return r_0.status !== "Pending";
}
function _LeaveInboxRequestsFilter(r) {
    return r.status === "Pending";
}
var _c;
__turbopack_context__.k.register(_c, "LeaveInbox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeaveApplyForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.mjs [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.mjs [app-client] (ecmascript) <export default as Calendar>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function LeaveApplyForm(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(54);
    if ($[0] !== "b47a5f010d7c35aed254607b461f575a6d5a9f09b005bf0e233bcb98d4e975eb") {
        for(let $i = 0; $i < 54; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "b47a5f010d7c35aed254607b461f575a6d5a9f09b005bf0e233bcb98d4e975eb";
    }
    const { applicantName, applicantMeta, submittedTo, onSubmit } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            from: "",
            to: "",
            reason: ""
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [done, setDone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t2;
    if ($[2] !== applicantMeta || $[3] !== applicantName || $[4] !== form.from || $[5] !== form.reason || $[6] !== form.to || $[7] !== onSubmit) {
        t2 = function handleSubmit(e) {
            e.preventDefault();
            if (!form.from || !form.reason.trim()) {
                setError("Please select a start date and provide a reason.");
                return;
            }
            setError("");
            onSubmit({
                name: applicantName,
                ...applicantMeta,
                from: form.from,
                to: form.to || form.from,
                reason: form.reason.trim()
            });
            setForm({
                from: "",
                to: "",
                reason: ""
            });
            setDone(true);
            setTimeout({
                "LeaveApplyForm[handleSubmit > setTimeout()]": ()=>setDone(false)
            }["LeaveApplyForm[handleSubmit > setTimeout()]"], 2500);
        };
        $[2] = applicantMeta;
        $[3] = applicantName;
        $[4] = form.from;
        $[5] = form.reason;
        $[6] = form.to;
        $[7] = onSubmit;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    const handleSubmit = t2;
    let t3;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-base font-semibold text-slate-900 dark:text-white",
            children: "Apply for Leave"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 73,
            columnNumber: 10
        }, this);
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    let t4;
    if ($[10] !== applicantName) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-medium text-slate-700 dark:text-slate-300",
            children: applicantName
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[10] = applicantName;
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    let t5;
    if ($[12] !== submittedTo) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-medium text-slate-700 dark:text-slate-300",
            children: submittedTo
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 88,
            columnNumber: 10
        }, this);
        $[12] = submittedTo;
        $[13] = t5;
    } else {
        t5 = $[13];
    }
    let t6;
    if ($[14] !== t4 || $[15] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-6 border-b border-slate-100 dark:border-slate-800 pb-4",
            children: [
                t3,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-slate-500 dark:text-slate-400 mt-1",
                    children: [
                        "Submitting as ",
                        t4,
                        ". Sent to ",
                        t5,
                        " for review."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                    lineNumber: 96,
                    columnNumber: 89
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 96,
            columnNumber: 10
        }, this);
        $[14] = t4;
        $[15] = t5;
        $[16] = t6;
    } else {
        t6 = $[16];
    }
    let t7;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5 block",
            children: "Start Date"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 105,
            columnNumber: 10
        }, this);
        $[17] = t7;
    } else {
        t7 = $[17];
    }
    let t8;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
            size: 14,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 112,
            columnNumber: 10
        }, this);
        $[18] = t8;
    } else {
        t8 = $[18];
    }
    let t9;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = ({
            "LeaveApplyForm[<input>.onChange]": (e_0)=>setForm({
                    "LeaveApplyForm[<input>.onChange > setForm()]": (f)=>({
                            ...f,
                            from: e_0.target.value
                        })
                }["LeaveApplyForm[<input>.onChange > setForm()]"])
        })["LeaveApplyForm[<input>.onChange]"];
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    let t10;
    if ($[20] !== done || $[21] !== form.from) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative",
                    children: [
                        t8,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "date",
                            disabled: done,
                            value: form.from,
                            onChange: t9,
                            className: "w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-400 shadow-sm disabled:opacity-60 pl-9 cursor-pointer"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                            lineNumber: 133,
                            columnNumber: 50
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                    lineNumber: 133,
                    columnNumber: 20
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 133,
            columnNumber: 11
        }, this);
        $[20] = done;
        $[21] = form.from;
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5 block",
            children: [
                "End Date ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-slate-400 font-normal ml-1",
                    children: "(Optional)"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                    lineNumber: 142,
                    columnNumber: 113
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 142,
            columnNumber: 11
        }, this);
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    let t12;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
            size: 14,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 149,
            columnNumber: 11
        }, this);
        $[24] = t12;
    } else {
        t12 = $[24];
    }
    let t13;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = ({
            "LeaveApplyForm[<input>.onChange]": (e_1)=>setForm({
                    "LeaveApplyForm[<input>.onChange > setForm()]": (f_0)=>({
                            ...f_0,
                            to: e_1.target.value
                        })
                }["LeaveApplyForm[<input>.onChange > setForm()]"])
        })["LeaveApplyForm[<input>.onChange]"];
        $[25] = t13;
    } else {
        t13 = $[25];
    }
    let t14;
    if ($[26] !== done || $[27] !== form.to) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t11,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative",
                    children: [
                        t12,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "date",
                            disabled: done,
                            value: form.to,
                            onChange: t13,
                            className: "w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-400 shadow-sm disabled:opacity-60 pl-9 cursor-pointer"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                            lineNumber: 170,
                            columnNumber: 52
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                    lineNumber: 170,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        $[26] = done;
        $[27] = form.to;
        $[28] = t14;
    } else {
        t14 = $[28];
    }
    let t15;
    if ($[29] !== t10 || $[30] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 gap-5",
            children: [
                t10,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 179,
            columnNumber: 11
        }, this);
        $[29] = t10;
        $[30] = t14;
        $[31] = t15;
    } else {
        t15 = $[31];
    }
    let t16;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5 block",
            children: "Reason for Leave"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 188,
            columnNumber: 11
        }, this);
        $[32] = t16;
    } else {
        t16 = $[32];
    }
    let t17;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "LeaveApplyForm[<textarea>.onChange]": (e_2)=>setForm({
                    "LeaveApplyForm[<textarea>.onChange > setForm()]": (f_1)=>({
                            ...f_1,
                            reason: e_2.target.value
                        })
                }["LeaveApplyForm[<textarea>.onChange > setForm()]"])
        })["LeaveApplyForm[<textarea>.onChange]"];
        $[33] = t17;
    } else {
        t17 = $[33];
    }
    let t18;
    if ($[34] !== done || $[35] !== form.reason) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t16,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    rows: 4,
                    disabled: done,
                    placeholder: "Briefly explain your reason for requesting leave...",
                    value: form.reason,
                    onChange: t17,
                    className: "w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-400 shadow-sm disabled:opacity-60 resize-none"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                    lineNumber: 209,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 209,
            columnNumber: 11
        }, this);
        $[34] = done;
        $[35] = form.reason;
        $[36] = t18;
    } else {
        t18 = $[36];
    }
    let t19;
    if ($[37] !== error) {
        t19 = error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 px-3 py-2 rounded-lg text-xs font-medium",
            children: error
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 218,
            columnNumber: 20
        }, this);
        $[37] = error;
        $[38] = t19;
    } else {
        t19 = $[38];
    }
    const t20 = `w-full sm:w-auto px-6 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm ${done ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/20" : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-600/20 active:scale-[0.98]"}`;
    let t21;
    if ($[39] !== done) {
        t21 = done ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                    lineNumber: 227,
                    columnNumber: 20
                }, this),
                " Request Submitted"
            ]
        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                    lineNumber: 227,
                    columnNumber: 72
                }, this),
                " Submit Application"
            ]
        }, void 0, true);
        $[39] = done;
        $[40] = t21;
    } else {
        t21 = $[40];
    }
    let t22;
    if ($[41] !== done || $[42] !== t20 || $[43] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pt-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                disabled: done,
                className: t20,
                children: t21
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
                lineNumber: 235,
                columnNumber: 33
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 235,
            columnNumber: 11
        }, this);
        $[41] = done;
        $[42] = t20;
        $[43] = t21;
        $[44] = t22;
    } else {
        t22 = $[44];
    }
    let t23;
    if ($[45] !== handleSubmit || $[46] !== t15 || $[47] !== t18 || $[48] !== t19 || $[49] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            className: "space-y-5",
            children: [
                t15,
                t18,
                t19,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 245,
            columnNumber: 11
        }, this);
        $[45] = handleSubmit;
        $[46] = t15;
        $[47] = t18;
        $[48] = t19;
        $[49] = t22;
        $[50] = t23;
    } else {
        t23 = $[50];
    }
    let t24;
    if ($[51] !== t23 || $[52] !== t6) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm p-6 relative overflow-hidden",
            children: [
                t6,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx",
            lineNumber: 257,
            columnNumber: 11
        }, this);
        $[51] = t23;
        $[52] = t6;
        $[53] = t24;
    } else {
        t24 = $[53];
    }
    return t24;
}
_s(LeaveApplyForm, "bnFLMK94VCRAhPT4L6NR6CJHXe8=");
_c = LeaveApplyForm;
var _c;
__turbopack_context__.k.register(_c, "LeaveApplyForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StudentHistoryModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs [app-client] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-client] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAttendanceStore.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const STATUS_META = {
    present: {
        label: "Present",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
        className: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
        dot: "bg-emerald-500"
    },
    absent: {
        label: "Absent",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"],
        className: "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20",
        dot: "bg-rose-500"
    },
    late: {
        label: "Late",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"],
        className: "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
        dot: "bg-amber-500"
    },
    "not-marked": {
        label: "Not Marked",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"],
        className: "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700",
        dot: "bg-slate-400"
    }
};
function StatusPill(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(7);
    if ($[0] !== "9f885d03879e4b0aec0a6aba45f267a942063d1bf2a8dec1290cc09e3436ded6") {
        for(let $i = 0; $i < 7; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9f885d03879e4b0aec0a6aba45f267a942063d1bf2a8dec1290cc09e3436ded6";
    }
    const { status } = t0;
    const meta = STATUS_META[status] || STATUS_META["not-marked"];
    const Icon = meta.icon;
    const t1 = `inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${meta.className}`;
    let t2;
    if ($[1] !== Icon) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
            size: 11,
            strokeWidth: 2.5
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
            lineNumber: 49,
            columnNumber: 10
        }, this);
        $[1] = Icon;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== meta.label || $[4] !== t1 || $[5] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t1,
            children: [
                t2,
                meta.label
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[3] = meta.label;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    return t3;
}
_c = StatusPill;
function formatDate(d) {
    return new Date(d).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}
function initials(name = "") {
    return name.trim().split(/\s+/).slice(0, 2).map((p)=>p[0]?.toUpperCase()).join("");
}
function ringColor(pct) {
    if (pct >= 90) return "#10b981"; // emerald-500
    if (pct >= 75) return "#f59e0b"; // amber-500
    return "#f43f5e"; // rose-500
}
function StudentHistoryModal({ slug, onClose }) {
    _s();
    const history = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "StudentHistoryModal.useAttendanceStore[history]": (s)=>s.selectedStudentHistory
    }["StudentHistoryModal.useAttendanceStore[history]"]);
    const isLoading = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "StudentHistoryModal.useAttendanceStore[isLoading]": (s)=>s.isLoadingSelectedStudentHistory
    }["StudentHistoryModal.useAttendanceStore[isLoading]"]);
    const fetchStudentHistory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "StudentHistoryModal.useAttendanceStore[fetchStudentHistory]": (s)=>s.fetchStudentHistory
    }["StudentHistoryModal.useAttendanceStore[fetchStudentHistory]"]);
    const clearSelectedStudentHistory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "StudentHistoryModal.useAttendanceStore[clearSelectedStudentHistory]": (s)=>s.clearSelectedStudentHistory
    }["StudentHistoryModal.useAttendanceStore[clearSelectedStudentHistory]"]);
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const perPage = 10;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudentHistoryModal.useEffect": ()=>{
            if (slug) fetchStudentHistory(slug);
            return ({
                "StudentHistoryModal.useEffect": ()=>clearSelectedStudentHistory()
            })["StudentHistoryModal.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["StudentHistoryModal.useEffect"], [
        slug
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudentHistoryModal.useEffect": ()=>{
            function onKey(e) {
                if (e.key === "Escape") onClose();
            }
            document.addEventListener("keydown", onKey);
            return ({
                "StudentHistoryModal.useEffect": ()=>document.removeEventListener("keydown", onKey)
            })["StudentHistoryModal.useEffect"];
        }
    }["StudentHistoryModal.useEffect"], [
        onClose
    ]);
    if (!slug) return null;
    const records = history?.records || [];
    const totalPages = Math.ceil(records.length / perPage) || 1;
    const paginated = records.slice((page - 1) * perPage, page * perPage);
    const stats = history?.stats;
    const pct = stats?.attendancePct ?? 0;
    const circumference = 2 * Math.PI * 26;
    const dashOffset = circumference * (1 - Math.min(100, Math.max(0, pct)) / 100);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden border border-slate-100 dark:border-slate-800",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-slate-900 dark:to-slate-900 shrink-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0",
                                    children: history?.student ? initials(history.student.name) : "…"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-sm font-bold text-slate-900 dark:text-white truncate",
                                            children: history?.student ? history.student.name : "Loading…"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 128,
                                            columnNumber: 15
                                        }, this),
                                        history?.student && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5",
                                            children: [
                                                "Roll No: ",
                                                history.student.rollNumber
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 131,
                                            columnNumber: 36
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 127,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 text-slate-500 transition-colors shrink-0",
                            "aria-label": "Close",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                            lineNumber: 136,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                    lineNumber: 122,
                    columnNumber: 9
                }, this),
                stats && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-5 px-5 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-16 h-16 shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 64 64",
                                    className: "w-16 h-16 -rotate-90",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: "32",
                                            cy: "32",
                                            r: "26",
                                            fill: "none",
                                            strokeWidth: "6",
                                            className: "stroke-slate-100 dark:stroke-slate-800"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 145,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: "32",
                                            cy: "32",
                                            r: "26",
                                            fill: "none",
                                            strokeWidth: "6",
                                            strokeLinecap: "round",
                                            stroke: ringColor(pct),
                                            strokeDasharray: circumference,
                                            strokeDashoffset: dashOffset,
                                            style: {
                                                transition: "stroke-dashoffset 0.4s ease"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 146,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 144,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute inset-0 flex items-center justify-center text-xs font-black text-slate-800 dark:text-slate-100",
                                    children: [
                                        pct,
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 150,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                            lineNumber: 143,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-3 gap-4 flex-1",
                            children: [
                                {
                                    label: "Present",
                                    value: stats.present,
                                    meta: STATUS_META.present
                                },
                                {
                                    label: "Absent",
                                    value: stats.absent,
                                    meta: STATUS_META.absent
                                },
                                {
                                    label: "Late",
                                    value: stats.late,
                                    meta: STATUS_META.late
                                }
                            ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `w-2 h-2 rounded-full shrink-0 ${s.meta.dot}`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 169,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-base font-black text-slate-800 dark:text-slate-100 leading-none",
                                                    children: s.value
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                                    lineNumber: 171,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-1",
                                                    children: s.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                                    lineNumber: 172,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 170,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, s.label, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 168,
                                    columnNumber: 23
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                            lineNumber: 155,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                    lineNumber: 142,
                    columnNumber: 19
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-y-auto",
                    children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-16 text-center text-sm text-slate-400",
                        children: "Loading attendance history…"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                        lineNumber: 180,
                        columnNumber: 24
                    }, this) : records.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-16 flex flex-col items-center justify-center text-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                                className: "w-8 h-8 text-slate-300 dark:text-slate-700"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                lineNumber: 181,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-slate-400",
                                children: "No attendance records found."
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                lineNumber: 182,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                        lineNumber: 180,
                        columnNumber: 141
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "w-full text-left text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                className: "bg-slate-50/80 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px] sticky top-0 backdrop-blur",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-b border-slate-200 dark:border-slate-800",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-5",
                                            children: "Date"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 186,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-3",
                                            children: "Subject"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 187,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-3",
                                            children: "Period"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 188,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-5 text-right",
                                            children: "Status"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                            lineNumber: 189,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 185,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                lineNumber: 184,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                className: "divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300",
                                children: paginated.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2.5 px-5 font-semibold",
                                                children: formatDate(r.date)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                                lineNumber: 194,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2.5 px-3",
                                                children: r.subject
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                                lineNumber: 195,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2.5 px-3 text-slate-500",
                                                children: r.period
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                                lineNumber: 196,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-2.5 px-5 text-right",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusPill, {
                                                    status: r.status
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                                    lineNumber: 198,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                                lineNumber: 197,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, r._id, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                        lineNumber: 193,
                                        columnNumber: 37
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                lineNumber: 192,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                        lineNumber: 183,
                        columnNumber: 22
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                    lineNumber: 179,
                    columnNumber: 9
                }, this),
                records.length > perPage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[11px] text-slate-500 dark:text-slate-400 font-medium",
                            children: [
                                "Showing ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-slate-700 dark:text-slate-300",
                                    children: [
                                        (page - 1) * perPage + 1,
                                        "–",
                                        Math.min(page * perPage, records.length)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 208,
                                    columnNumber: 23
                                }, this),
                                " of",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-slate-700 dark:text-slate-300",
                                    children: records.length
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 210,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                            lineNumber: 207,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    disabled: page === 1,
                                    onClick: ()=>setPage((p)=>p - 1),
                                    className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors",
                                    "aria-label": "Previous page",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                        lineNumber: 214,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 213,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[11px] font-bold text-slate-600 dark:text-slate-300 px-1.5 tabular-nums",
                                    children: [
                                        page,
                                        " / ",
                                        totalPages
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 216,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    disabled: page === totalPages,
                                    onClick: ()=>setPage((p)=>p + 1),
                                    className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors",
                                    "aria-label": "Next page",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                        lineNumber: 220,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                                    lineNumber: 219,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                            lineNumber: 212,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
                    lineNumber: 206,
                    columnNumber: 38
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
            lineNumber: 120,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx",
        lineNumber: 119,
        columnNumber: 10
    }, this);
}
_s(StudentHistoryModal, "FEeKHzJ6NaDA/oyRiDI8WvCTro4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"]
    ];
});
_c1 = StudentHistoryModal;
var _c, _c1;
__turbopack_context__.k.register(_c, "StatusPill");
__turbopack_context__.k.register(_c1, "StudentHistoryModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SectionRosterBrowser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.mjs [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$school$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__School$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/school.mjs [app-client] (ecmascript) <export default as School>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAttendanceStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$StudentHistoryModal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/StudentHistoryModal.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const PAGE_SIZE = 10;
function pctColor(pct) {
    if (pct >= 90) return "text-emerald-600 dark:text-emerald-400";
    if (pct >= 75) return "text-amber-600 dark:text-amber-400";
    return "text-rose-600 dark:text-rose-400";
}
function pctBarColor(pct) {
    if (pct >= 90) return "bg-emerald-500";
    if (pct >= 75) return "bg-amber-500";
    return "bg-rose-500";
}
function initials(name = "") {
    return name.trim().split(/\s+/).slice(0, 2).map((p)=>p[0]?.toUpperCase()).join("");
}
// Deterministic soft avatar color from the student's name, so each row reads
// distinctly without random re-renders shuffling colors.
const AVATAR_PALETTE = [
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
    "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
    "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
    "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
];
function avatarColor(name = "") {
    let hash = 0;
    for(let i = 0; i < name.length; i++)hash = (hash * 31 + name.charCodeAt(i)) % AVATAR_PALETTE.length;
    return AVATAR_PALETTE[Math.abs(hash)];
}
function SectionRosterBrowser({ sections, isLoading }) {
    _s();
    const sectionRoster = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "SectionRosterBrowser.useAttendanceStore[sectionRoster]": (s)=>s.sectionRoster
    }["SectionRosterBrowser.useAttendanceStore[sectionRoster]"]);
    const isLoadingRoster = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "SectionRosterBrowser.useAttendanceStore[isLoadingRoster]": (s)=>s.isLoadingSectionRoster
    }["SectionRosterBrowser.useAttendanceStore[isLoadingRoster]"]);
    const fetchSectionRoster = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "SectionRosterBrowser.useAttendanceStore[fetchSectionRoster]": (s)=>s.fetchSectionRoster
    }["SectionRosterBrowser.useAttendanceStore[fetchSectionRoster]"]);
    const clearSectionRoster = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])({
        "SectionRosterBrowser.useAttendanceStore[clearSectionRoster]": (s)=>s.clearSectionRoster
    }["SectionRosterBrowser.useAttendanceStore[clearSectionRoster]"]);
    const [activeSectionId, setActiveSectionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedStudentSlug, setSelectedStudentSlug] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SectionRosterBrowser.useEffect": ()=>{
            if (activeSectionId) fetchSectionRoster(activeSectionId);
            return ({
                "SectionRosterBrowser.useEffect": ()=>clearSectionRoster()
            })["SectionRosterBrowser.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["SectionRosterBrowser.useEffect"], [
        activeSectionId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SectionRosterBrowser.useEffect": ()=>{
            setPage(1);
        }
    }["SectionRosterBrowser.useEffect"], [
        query,
        activeSectionId
    ]);
    const roster = sectionRoster?.roster || [];
    const section = sectionRoster?.section;
    const filteredRoster = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SectionRosterBrowser.useMemo[filteredRoster]": ()=>{
            if (!query.trim()) return roster;
            const q = query.trim().toLowerCase();
            return roster.filter({
                "SectionRosterBrowser.useMemo[filteredRoster]": (s)=>s.name.toLowerCase().includes(q) || String(s.rollNumber).toLowerCase().includes(q)
            }["SectionRosterBrowser.useMemo[filteredRoster]"]);
        }
    }["SectionRosterBrowser.useMemo[filteredRoster]"], [
        roster,
        query
    ]);
    const totalPages = Math.max(1, Math.ceil(filteredRoster.length / PAGE_SIZE));
    const pagedRoster = filteredRoster.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    // --- Roster view for one section ---
    if (activeSectionId) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-slate-900 dark:to-slate-900",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setActiveSectionId(null),
                            className: "p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 text-slate-500 transition-colors shrink-0",
                            "aria-label": "Back to sections",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0",
                            children: section ? `${section.gradeClass}${section.section}` : "—"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                            lineNumber: 77,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 mr-auto",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-sm font-bold text-slate-900 dark:text-white truncate",
                                    children: section ? `${section.gradeClass} - ${section.section}` : "Loading…"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
                                    children: [
                                        roster.length,
                                        " student",
                                        roster.length !== 1 ? "s" : "",
                                        " · term-to-date attendance"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-full sm:w-56",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: query,
                                    onChange: (e)=>setQuery(e.target.value),
                                    placeholder: "Search name or roll no.",
                                    className: "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 92,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                            lineNumber: 90,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "overflow-x-auto",
                    children: isLoadingRoster ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-16 text-center text-sm text-slate-400",
                        children: "Loading roster…"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                        lineNumber: 97,
                        columnNumber: 30
                    }, this) : filteredRoster.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-16 text-center text-sm text-slate-400",
                        children: roster.length === 0 ? "No active students in this section." : "No students match your search."
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                        lineNumber: 97,
                        columnNumber: 142
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "w-full text-left text-sm whitespace-nowrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                className: "text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-b border-slate-100 dark:border-slate-800",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-5",
                                            children: "Student"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                            lineNumber: 102,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-3",
                                            children: "Roll No"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                            lineNumber: 103,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-3",
                                            children: "Attendance"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                            lineNumber: 104,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            className: "py-3 px-5 text-right",
                                            children: "Actions"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                            lineNumber: 105,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 101,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 100,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                className: "divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300",
                                children: pagedRoster.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer group",
                                        onClick: ()=>setSelectedStudentSlug(s.slug),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-5",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${avatarColor(s.name)}`,
                                                            children: initials(s.name)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                            lineNumber: 112,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-bold text-slate-900 dark:text-slate-100 text-xs truncate",
                                                            children: s.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                            lineNumber: 115,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                    lineNumber: 111,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 110,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-3 font-mono text-xs text-slate-500 dark:text-slate-400",
                                                children: s.rollNumber
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 120,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2 w-32",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: `h-full rounded-full ${pctBarColor(s.overallAttendancePct)}`,
                                                                style: {
                                                                    width: `${Math.min(100, Math.max(0, s.overallAttendancePct))}%`
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                                lineNumber: 126,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                            lineNumber: 125,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `font-bold text-xs tabular-nums ${pctColor(s.overallAttendancePct)}`,
                                                            children: [
                                                                s.overallAttendancePct,
                                                                "%"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                            lineNumber: 130,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                    lineNumber: 124,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 123,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-3 px-5 text-right",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        setSelectedStudentSlug(s.slug);
                                                    },
                                                    className: "inline-flex items-center gap-1.5 bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white text-[11px] font-bold px-3 py-1.5 rounded-lg transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                            lineNumber: 140,
                                                            columnNumber: 25
                                                        }, this),
                                                        " History"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                    lineNumber: 136,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 135,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, s.studentId, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 109,
                                        columnNumber: 39
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 108,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                        lineNumber: 99,
                        columnNumber: 22
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                    lineNumber: 96,
                    columnNumber: 9
                }, this),
                filteredRoster.length > PAGE_SIZE && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-slate-800",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[11px] text-slate-500 dark:text-slate-400",
                            children: [
                                "Showing ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-slate-700 dark:text-slate-300",
                                    children: [
                                        (page - 1) * PAGE_SIZE + 1,
                                        "–",
                                        Math.min(page * PAGE_SIZE, filteredRoster.length)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 151,
                                    columnNumber: 23
                                }, this),
                                " of",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-slate-700 dark:text-slate-300",
                                    children: filteredRoster.length
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 153,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                            lineNumber: 150,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setPage((p)=>Math.max(1, p - 1)),
                                    disabled: page === 1,
                                    className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors",
                                    "aria-label": "Previous page",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 157,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 156,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[11px] font-bold text-slate-600 dark:text-slate-300 px-1.5 tabular-nums",
                                    children: [
                                        page,
                                        " / ",
                                        totalPages
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 159,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setPage((p)=>Math.min(totalPages, p + 1)),
                                    disabled: page === totalPages,
                                    className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors",
                                    "aria-label": "Next page",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        className: "w-3.5 h-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 163,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                    lineNumber: 162,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                            lineNumber: 155,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                    lineNumber: 149,
                    columnNumber: 47
                }, this),
                selectedStudentSlug && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$StudentHistoryModal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    slug: selectedStudentSlug,
                    onClose: ()=>setSelectedStudentSlug(null)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                    lineNumber: 168,
                    columnNumber: 33
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
            lineNumber: 70,
            columnNumber: 12
        }, this);
    }
    // --- Section list ---
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-slate-900 dark:to-slate-900",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$school$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__School$3e$__["School"], {
                                size: 16,
                                className: "text-indigo-500"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this),
                            " Class & Section Attendance"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5",
                        children: "Select a section to view its roster and student-wise attendance"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                lineNumber: 174,
                columnNumber: 7
            }, this),
            isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "py-16 text-center text-sm text-slate-400",
                children: "Loading sections…"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                lineNumber: 183,
                columnNumber: 20
            }, this) : sections.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "py-16 text-center text-sm text-slate-400",
                children: "No sections found."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                lineNumber: 183,
                columnNumber: 128
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-5",
                children: sections.map((sec)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setActiveSectionId(sec.sectionId),
                        className: "text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-100/60 dark:hover:shadow-none bg-white dark:bg-slate-800/30 transition-all group relative overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute -right-4 -top-4 w-16 h-16 rounded-full bg-indigo-50 dark:bg-indigo-500/10 group-hover:scale-125 transition-transform"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 185,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative flex items-center justify-between mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-[11px]",
                                        children: [
                                            sec.gradeClass,
                                            sec.section
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 188,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                        size: 14,
                                        className: "text-slate-400 group-hover:text-indigo-500 transition-colors"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 192,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 187,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-bold text-slate-900 dark:text-white",
                                        children: [
                                            sec.gradeClass,
                                            " - ",
                                            sec.section
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 196,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                                className: "w-3 h-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 200,
                                                columnNumber: 19
                                            }, this),
                                            sec.totalStudents,
                                            " students",
                                            sec.classTeacher ? ` · ${sec.classTeacher}` : ""
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 199,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 195,
                                columnNumber: 15
                            }, this),
                            sec.today && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative flex items-center gap-2 text-[10px] font-bold mt-3 pt-3 border-t border-slate-100 dark:border-slate-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-1.5 h-1.5 rounded-full bg-emerald-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 208,
                                                columnNumber: 21
                                            }, this),
                                            " ",
                                            sec.today.present,
                                            " Present"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 207,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 text-rose-600 dark:text-rose-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-1.5 h-1.5 rounded-full bg-rose-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 211,
                                                columnNumber: 21
                                            }, this),
                                            " ",
                                            sec.today.absent,
                                            " Absent"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 210,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 text-slate-400",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                                lineNumber: 214,
                                                columnNumber: 21
                                            }, this),
                                            " ",
                                            sec.today.notMarked,
                                            " Unmarked"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                        lineNumber: 213,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                                lineNumber: 206,
                                columnNumber: 29
                            }, this)
                        ]
                    }, sec.sectionId, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                        lineNumber: 184,
                        columnNumber: 32
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
                lineNumber: 183,
                columnNumber: 213
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx",
        lineNumber: 173,
        columnNumber: 10
    }, this);
}
_s(SectionRosterBrowser, "RSIRs9W44YVWCvupuiOKFM3X3GI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"]
    ];
});
_c = SectionRosterBrowser;
var _c;
__turbopack_context__.k.register(_c, "SectionRosterBrowser");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TeacherAttendancePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/authStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/use-leave-store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Teachertakeattendance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Teachertakeattendance.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveinbox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveapplyform$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$SectionRosterBrowser$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const TABS = [
    "Take Attendance",
    "View Attendance",
    "Student Leave Requests",
    "Apply Leave"
];
function TeacherAttendancePage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(46);
    if ($[0] !== "141e2a4a4dc07e2b7ecdd8da9ca6d870de72cfe8df282acc23e86d4a3274ed2d") {
        for(let $i = 0; $i < 46; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "141e2a4a4dc07e2b7ecdd8da9ca6d870de72cfe8df282acc23e86d4a3274ed2d";
    }
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(TABS[0]);
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])(_TeacherAttendancePageUseAuthStore);
    const inbox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_TeacherAttendancePageUseLeaveStore);
    const fetchInbox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_TeacherAttendancePageUseLeaveStore2);
    const approveLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_TeacherAttendancePageUseLeaveStore3);
    const denyLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_TeacherAttendancePageUseLeaveStore4);
    const myLeaves = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_TeacherAttendancePageUseLeaveStore5);
    const fetchMyLeaves = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_TeacherAttendancePageUseLeaveStore6);
    const submitLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_TeacherAttendancePageUseLeaveStore7);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [mySections, setMySections] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    const [isLoadingMySections, setIsLoadingMySections] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    let t2;
    if ($[2] !== fetchInbox || $[3] !== tab || $[4] !== user) {
        t1 = ({
            "TeacherAttendancePage[useEffect()]": ()=>{
                if (user && tab === "Student Leave Requests") {
                    fetchInbox();
                }
            }
        })["TeacherAttendancePage[useEffect()]"];
        t2 = [
            user,
            tab,
            fetchInbox
        ];
        $[2] = fetchInbox;
        $[3] = tab;
        $[4] = user;
        $[5] = t1;
        $[6] = t2;
    } else {
        t1 = $[5];
        t2 = $[6];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    let t4;
    if ($[7] !== fetchMyLeaves || $[8] !== tab || $[9] !== user) {
        t3 = ({
            "TeacherAttendancePage[useEffect()]": ()=>{
                if (user && tab === "Apply Leave") {
                    fetchMyLeaves();
                }
            }
        })["TeacherAttendancePage[useEffect()]"];
        t4 = [
            user,
            tab,
            fetchMyLeaves
        ];
        $[7] = fetchMyLeaves;
        $[8] = tab;
        $[9] = user;
        $[10] = t3;
        $[11] = t4;
    } else {
        t3 = $[10];
        t4 = $[11];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t3, t4);
    let t5;
    let t6;
    if ($[12] !== tab || $[13] !== user) {
        t5 = ({
            "TeacherAttendancePage[useEffect()]": ()=>{
                if (!user || tab !== "View Attendance") {
                    return;
                }
                setIsLoadingMySections(true);
                const base = ("TURBOPACK compile-time truthy", 1) ? `${"TURBOPACK compile-time value", "http://localhost:5000"}/api` : "TURBOPACK unreachable";
                fetch(`${base}/teacher/my-assignments`, {
                    credentials: "include"
                }).then(_TeacherAttendancePageUseEffectAnonymous).then({
                    "TeacherAttendancePage[useEffect() > (anonymous)()]": (json)=>{
                        const assignments = json?.data?.assignments || [];
                        const seen = new Map();
                        for (const a of assignments){
                            const sec = a.sectionId;
                            if (sec && !seen.has(String(sec._id))) {
                                seen.set(String(sec._id), {
                                    sectionId: sec._id,
                                    gradeClass: sec.gradeClass,
                                    section: sec.section,
                                    totalStudents: null,
                                    today: null
                                });
                            }
                        }
                        setMySections(Array.from(seen.values()));
                    }
                }["TeacherAttendancePage[useEffect() > (anonymous)()]"]).finally({
                    "TeacherAttendancePage[useEffect() > (anonymous)()]": ()=>setIsLoadingMySections(false)
                }["TeacherAttendancePage[useEffect() > (anonymous)()]"]);
            }
        })["TeacherAttendancePage[useEffect()]"];
        t6 = [
            user,
            tab
        ];
        $[12] = tab;
        $[13] = user;
        $[14] = t5;
        $[15] = t6;
    } else {
        t5 = $[14];
        t6 = $[15];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t5, t6);
    if (!user) {
        let t7;
        if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-slate-500",
                children: "Loading…"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                lineNumber: 128,
                columnNumber: 12
            }, this);
            $[16] = t7;
        } else {
            t7 = $[16];
        }
        return t7;
    }
    let t7;
    if ($[17] !== submitLeave) {
        t7 = async function handleSubmitLeave(payload) {
            await submitLeave(payload);
        };
        $[17] = submitLeave;
        $[18] = t7;
    } else {
        t7 = $[18];
    }
    const handleSubmitLeave = t7;
    let t8;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = {
            flexWrap: "wrap",
            width: "fit-content"
        };
        $[19] = t8;
    } else {
        t8 = $[19];
    }
    let t9;
    if ($[20] !== tab) {
        t9 = TABS.map({
            "TeacherAttendancePage[TABS.map()]": (t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "TeacherAttendancePage[TABS.map() > <button>.onClick]": ()=>setTab(t)
                    }["TeacherAttendancePage[TABS.map() > <button>.onClick]"],
                    className: `px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${tab === t ? "bg-white dark:bg-slate-700 text-primary shadow-sm" : "text-slate-500 dark:text-slate-400"}`,
                    children: t
                }, t, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                    lineNumber: 159,
                    columnNumber: 49
                }, this)
        }["TeacherAttendancePage[TABS.map()]"]);
        $[20] = tab;
        $[21] = t9;
    } else {
        t9 = $[21];
    }
    let t10;
    if ($[22] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1 w-fit-content overflow-x-auto no-scrollbar",
            style: t8,
            children: t9
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        $[22] = t9;
        $[23] = t10;
    } else {
        t10 = $[23];
    }
    let t11;
    if ($[24] !== tab) {
        t11 = tab === "Take Attendance" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Teachertakeattendance$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
            lineNumber: 178,
            columnNumber: 40
        }, this);
        $[24] = tab;
        $[25] = t11;
    } else {
        t11 = $[25];
    }
    let t12;
    if ($[26] !== isLoadingMySections || $[27] !== mySections || $[28] !== tab) {
        t12 = tab === "View Attendance" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$SectionRosterBrowser$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            sections: mySections,
            isLoading: isLoadingMySections
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
            lineNumber: 186,
            columnNumber: 40
        }, this);
        $[26] = isLoadingMySections;
        $[27] = mySections;
        $[28] = tab;
        $[29] = t12;
    } else {
        t12 = $[29];
    }
    let t13;
    if ($[30] !== approveLeave || $[31] !== denyLeave || $[32] !== inbox || $[33] !== tab) {
        t13 = tab === "Student Leave Requests" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveinbox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            title: "Student Leave Requests",
            subtitle: "Pending approvals from your class",
            requests: inbox,
            onApprove: {
                "TeacherAttendancePage[<LeaveInbox>.onApprove]": (id)=>approveLeave(id)
            }["TeacherAttendancePage[<LeaveInbox>.onApprove]"],
            onDeny: {
                "TeacherAttendancePage[<LeaveInbox>.onDeny]": (id_0)=>denyLeave(id_0)
            }["TeacherAttendancePage[<LeaveInbox>.onDeny]"]
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
            lineNumber: 196,
            columnNumber: 47
        }, this);
        $[30] = approveLeave;
        $[31] = denyLeave;
        $[32] = inbox;
        $[33] = tab;
        $[34] = t13;
    } else {
        t13 = $[34];
    }
    let t14;
    if ($[35] !== handleSubmitLeave || $[36] !== myLeaves || $[37] !== tab || $[38] !== user) {
        t14 = tab === "Apply Leave" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 xl:grid-cols-3 gap-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "xl:col-span-2",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveapplyform$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        applicantName: user.name,
                        applicantMeta: {
                            role: "Teacher"
                        },
                        submittedTo: "the Principal",
                        onSubmit: handleSubmitLeave
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                        lineNumber: 211,
                        columnNumber: 122
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                    lineNumber: 211,
                    columnNumber: 91
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "dashboard-card p-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-display font-semibold text-foreground mb-3",
                            children: "My Requests"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                            lineNumber: 213,
                            columnNumber: 113
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2.5",
                            children: [
                                myLeaves.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-slate-400 dark:text-slate-500",
                                    children: "No leave requests yet."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                                    lineNumber: 213,
                                    columnNumber: 254
                                }, this),
                                myLeaves.map(_TeacherAttendancePageMyLeavesMap)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                            lineNumber: 213,
                            columnNumber: 199
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                    lineNumber: 213,
                    columnNumber: 77
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
            lineNumber: 211,
            columnNumber: 36
        }, this);
        $[35] = handleSubmitLeave;
        $[36] = myLeaves;
        $[37] = tab;
        $[38] = user;
        $[39] = t14;
    } else {
        t14 = $[39];
    }
    let t15;
    if ($[40] !== t10 || $[41] !== t11 || $[42] !== t12 || $[43] !== t13 || $[44] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4 max-w-full overflow-hidden",
            children: [
                t10,
                t11,
                t12,
                t13,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
            lineNumber: 224,
            columnNumber: 11
        }, this);
        $[40] = t10;
        $[41] = t11;
        $[42] = t12;
        $[43] = t13;
        $[44] = t14;
        $[45] = t15;
    } else {
        t15 = $[45];
    }
    return t15;
}
_s(TeacherAttendancePage, "CFMVKv3oD+xSm9JhubWjs595js8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"]
    ];
});
_c = TeacherAttendancePage;
function _TeacherAttendancePageMyLeavesMap(r_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-between text-xs gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-slate-700 dark:text-slate-300 font-medium truncate",
                children: [
                    r_0.from,
                    r_0.to !== r_0.from ? ` – ${r_0.to}` : ""
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                lineNumber: 237,
                columnNumber: 88
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `shrink-0 font-bold px-2 py-0.5 rounded-full text-[10px] ${r_0.status === "Approved" ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : r_0.status === "Denied" ? "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300" : "bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300"}`,
                children: r_0.status
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
                lineNumber: 237,
                columnNumber: 222
            }, this)
        ]
    }, r_0.id, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx",
        lineNumber: 237,
        columnNumber: 10
    }, this);
}
function _TeacherAttendancePageUseEffectAnonymous(r) {
    return r.json();
}
function _TeacherAttendancePageUseLeaveStore7(s_6) {
    return s_6.submitLeave;
}
function _TeacherAttendancePageUseLeaveStore6(s_5) {
    return s_5.fetchMyLeaves;
}
function _TeacherAttendancePageUseLeaveStore5(s_4) {
    return s_4.myLeaves;
}
function _TeacherAttendancePageUseLeaveStore4(s_3) {
    return s_3.denyLeave;
}
function _TeacherAttendancePageUseLeaveStore3(s_2) {
    return s_2.approveLeave;
}
function _TeacherAttendancePageUseLeaveStore2(s_1) {
    return s_1.fetchInbox;
}
function _TeacherAttendancePageUseLeaveStore(s_0) {
    return s_0.inbox;
}
function _TeacherAttendancePageUseAuthStore(s) {
    return s.user;
}
var _c;
__turbopack_context__.k.register(_c, "TeacherAttendancePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StudentAttendanceView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/authStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/use-leave-store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAttendanceStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveapplyform$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Leaveapplyform.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.mjs [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.mjs [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-client] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs [app-client] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.mjs [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/history.mjs [app-client] (ecmascript) <export default as History>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const RECORD_STATUS_META = {
    present: {
        label: "Present",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
        className: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
    },
    absent: {
        label: "Absent",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"],
        className: "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
    },
    late: {
        label: "Late",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"],
        className: "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
    },
    "not-marked": {
        label: "Not Marked",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"],
        className: "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
    }
};
function RecordStatusPill(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(7);
    if ($[0] !== "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53") {
        for(let $i = 0; $i < 7; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53";
    }
    const { status } = t0;
    const meta = RECORD_STATUS_META[status] || RECORD_STATUS_META["not-marked"];
    const Icon = meta.icon;
    const t1 = `inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${meta.className}`;
    let t2;
    if ($[1] !== Icon) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
            size: 11,
            strokeWidth: 2.5
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 48,
            columnNumber: 10
        }, this);
        $[1] = Icon;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== meta.label || $[4] !== t1 || $[5] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t1,
            children: [
                t2,
                meta.label
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 56,
            columnNumber: 10
        }, this);
        $[3] = meta.label;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    return t3;
}
_c = RecordStatusPill;
function formatRecordDate(d) {
    return new Date(d).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}
// Full attendance record history, styled after FeesTable (StudentAvatar-less
// since this is the student's own single-row-per-period history, not a
// per-student roster).
function AttendanceHistoryTable(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(22);
    if ($[0] !== "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53") {
        for(let $i = 0; $i < 22; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53";
    }
    const { records } = t0;
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const totalPages = Math.ceil(records.length / 10) || 1;
    let t1;
    let t2;
    let t3;
    let t4;
    if ($[1] !== page || $[2] !== records) {
        const paginated = records.slice((page - 1) * 10, page * 10);
        t3 = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col";
        let t5;
        if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"], {
                        size: 16,
                        className: "text-indigo-500"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 99,
                        columnNumber: 107
                    }, this),
                    "Attendance History"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 99,
                columnNumber: 12
            }, this);
            $[7] = t5;
        } else {
            t5 = $[7];
        }
        if ($[8] !== records.length) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-5 py-4 border-b border-slate-200/60 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50",
                children: [
                    t5,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[10px] font-bold bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-md uppercase tracking-wider",
                        children: [
                            records.length,
                            " Records"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 105,
                        columnNumber: 164
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 105,
                columnNumber: 12
            }, this);
            $[8] = records.length;
            $[9] = t4;
        } else {
            t4 = $[9];
        }
        t1 = "overflow-x-auto";
        t2 = records.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center text-center py-16",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl flex items-center justify-center mb-4 shadow-sm",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                        size: 20,
                        className: "text-slate-400"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 112,
                        columnNumber: 273
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 112,
                    columnNumber: 110
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm font-bold text-slate-800 dark:text-slate-200",
                    children: "No attendance records yet"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 112,
                    columnNumber: 332
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs text-slate-500 dark:text-slate-400 mt-1",
                    children: "Your attendance history will appear here once classes are marked."
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 112,
                    columnNumber: 429
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 112,
            columnNumber: 33
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            className: "w-full text-left text-sm whitespace-nowrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    className: "bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider text-[10px]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        className: "border-b border-slate-200 dark:border-slate-800",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "py-4 px-5",
                                children: "Date"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                                lineNumber: 112,
                                columnNumber: 830
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "py-4 px-3",
                                children: "Subject"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                                lineNumber: 112,
                                columnNumber: 865
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "py-4 px-3",
                                children: "Period"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                                lineNumber: 112,
                                columnNumber: 903
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "py-4 px-5 text-right",
                                children: "Status"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                                lineNumber: 112,
                                columnNumber: 940
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 112,
                        columnNumber: 766
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 112,
                    columnNumber: 632
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    className: "divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300",
                    children: paginated.map(_AttendanceHistoryTablePaginatedMap)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 112,
                    columnNumber: 1001
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 112,
            columnNumber: 570
        }, this);
        $[1] = page;
        $[2] = records;
        $[3] = t1;
        $[4] = t2;
        $[5] = t3;
        $[6] = t4;
    } else {
        t1 = $[3];
        t2 = $[4];
        t3 = $[5];
        t4 = $[6];
    }
    let t5;
    if ($[10] !== t1 || $[11] !== t2) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 127,
            columnNumber: 10
        }, this);
        $[10] = t1;
        $[11] = t2;
        $[12] = t5;
    } else {
        t5 = $[12];
    }
    let t6;
    if ($[13] !== page || $[14] !== records.length || $[15] !== totalPages) {
        t6 = records.length > 10 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40 mt-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs text-slate-500 font-medium",
                    children: [
                        "Showing ",
                        (page - 1) * 10 + 1,
                        " to ",
                        Math.min(page * 10, records.length),
                        " of ",
                        records.length
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 136,
                    columnNumber: 180
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            disabled: page === 1,
                            onClick: {
                                "AttendanceHistoryTable[<button>.onClick]": ()=>setPage(_AttendanceHistoryTableButtonOnClickSetPage)
                            }["AttendanceHistoryTable[<button>.onClick]"],
                            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50 transition-colors",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                                lineNumber: 138,
                                columnNumber: 223
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                            lineNumber: 136,
                            columnNumber: 371
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-bold px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm",
                            children: [
                                page,
                                " / ",
                                totalPages
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                            lineNumber: 138,
                            columnNumber: 257
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            disabled: page === totalPages,
                            onClick: {
                                "AttendanceHistoryTable[<button>.onClick]": ()=>setPage(_AttendanceHistoryTableButtonOnClickSetPage2)
                            }["AttendanceHistoryTable[<button>.onClick]"],
                            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50 transition-colors",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                                lineNumber: 140,
                                columnNumber: 223
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                            lineNumber: 138,
                            columnNumber: 427
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 136,
                    columnNumber: 330
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 136,
            columnNumber: 33
        }, this);
        $[13] = page;
        $[14] = records.length;
        $[15] = totalPages;
        $[16] = t6;
    } else {
        t6 = $[16];
    }
    let t7;
    if ($[17] !== t3 || $[18] !== t4 || $[19] !== t5 || $[20] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t4,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 150,
            columnNumber: 10
        }, this);
        $[17] = t3;
        $[18] = t4;
        $[19] = t5;
        $[20] = t6;
        $[21] = t7;
    } else {
        t7 = $[21];
    }
    return t7;
}
_s(AttendanceHistoryTable, "/DWZXlUKUNETkaaw7t58aXy53hg=");
_c1 = AttendanceHistoryTable;
// Accent palette shared with the compact stat-card style used on the
// Principal dashboard — keeps the visual language consistent across roles.
function _AttendanceHistoryTableButtonOnClickSetPage2(p_0) {
    return p_0 + 1;
}
function _AttendanceHistoryTableButtonOnClickSetPage(p) {
    return p - 1;
}
function _AttendanceHistoryTablePaginatedMap(r) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
        className: "hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                className: "py-3 px-5 font-bold text-slate-900 dark:text-slate-100 text-xs",
                children: formatRecordDate(r.date)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 171,
                columnNumber: 101
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                className: "py-3 px-3 text-xs",
                children: r.subject
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 171,
                columnNumber: 211
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                className: "py-3 px-3 text-xs text-slate-500",
                children: r.period
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 171,
                columnNumber: 261
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                className: "py-3 px-5 text-right",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RecordStatusPill, {
                    status: r.status
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 171,
                    columnNumber: 362
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 171,
                columnNumber: 325
            }, this)
        ]
    }, r._id, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
        lineNumber: 171,
        columnNumber: 10
    }, this);
}
const ACCENTS = {
    indigo: {
        icon: "text-indigo-600 dark:text-indigo-400",
        iconBg: "bg-indigo-50 dark:bg-indigo-500/15",
        bar: "bg-indigo-500"
    },
    emerald: {
        icon: "text-emerald-600 dark:text-emerald-400",
        iconBg: "bg-emerald-50 dark:bg-emerald-500/15",
        bar: "bg-emerald-500"
    },
    rose: {
        icon: "text-rose-600 dark:text-rose-400",
        iconBg: "bg-rose-50 dark:bg-rose-500/15",
        bar: "bg-rose-500"
    },
    amber: {
        icon: "text-amber-600 dark:text-amber-400",
        iconBg: "bg-amber-50 dark:bg-amber-500/15",
        bar: "bg-amber-500"
    }
};
function StudentAttendanceView() {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(51);
    if ($[0] !== "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53") {
        for(let $i = 0; $i < 51; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53";
    }
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])(_StudentAttendanceViewUseAuthStore);
    const myLeaves = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_StudentAttendanceViewUseLeaveStore);
    const fetchMyLeaves = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_StudentAttendanceViewUseLeaveStore2);
    const submitLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_StudentAttendanceViewUseLeaveStore3);
    const studentHistory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_StudentAttendanceViewUseAttendanceStore);
    const fetchMyAttendance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_StudentAttendanceViewUseAttendanceStore2);
    let t0;
    let t1;
    if ($[1] !== fetchMyAttendance || $[2] !== fetchMyLeaves || $[3] !== user) {
        t0 = ({
            "StudentAttendanceView[useEffect()]": ()=>{
                if (user) {
                    fetchMyLeaves();
                    fetchMyAttendance();
                }
            }
        })["StudentAttendanceView[useEffect()]"];
        t1 = [
            user,
            fetchMyLeaves,
            fetchMyAttendance
        ];
        $[1] = fetchMyAttendance;
        $[2] = fetchMyLeaves;
        $[3] = user;
        $[4] = t0;
        $[5] = t1;
    } else {
        t0 = $[4];
        t1 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    if (!user) {
        let t2;
        if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-slate-500",
                children: "Loading…"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 234,
                columnNumber: 12
            }, this);
            $[6] = t2;
        } else {
            t2 = $[6];
        }
        return t2;
    }
    let t2;
    if ($[7] !== submitLeave) {
        t2 = async function handleSubmitLeave(payload) {
            await submitLeave(payload);
        };
        $[7] = submitLeave;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    const handleSubmitLeave = t2;
    const s_5 = studentHistory?.stats;
    const t3 = s_5 ? `${s_5.attendancePct}%` : "\u2014";
    const t4 = s_5 ? `${s_5.total} periods recorded` : "";
    let t5;
    if ($[9] !== t3 || $[10] !== t4) {
        t5 = {
            label: "Overall Attendance",
            value: t3,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
            accent: "indigo",
            trend: t4
        };
        $[9] = t3;
        $[10] = t4;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    const t6 = s_5 ? String(s_5.present) : "\u2014";
    let t7;
    if ($[12] !== t6) {
        t7 = {
            label: "Days Present",
            value: t6,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
            accent: "emerald",
            trend: "Consistent"
        };
        $[12] = t6;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    const t8 = s_5 ? String(s_5.absent) : "\u2014";
    const t9 = s_5 && s_5.absent > 0 ? "Needs attention" : "On track";
    let t10;
    if ($[14] !== t8 || $[15] !== t9) {
        t10 = {
            label: "Days Absent",
            value: t8,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"],
            accent: "rose",
            trend: t9
        };
        $[14] = t8;
        $[15] = t9;
        $[16] = t10;
    } else {
        t10 = $[16];
    }
    const t11 = s_5 ? String(s_5.late) : "\u2014";
    let t12;
    if ($[17] !== t11) {
        t12 = {
            label: "Days Late",
            value: t11,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"],
            accent: "amber",
            trend: "Mostly on time"
        };
        $[17] = t11;
        $[18] = t12;
    } else {
        t12 = $[18];
    }
    let t13;
    if ($[19] !== t10 || $[20] !== t12 || $[21] !== t5 || $[22] !== t7) {
        t13 = [
            t5,
            t7,
            t10,
            t12
        ];
        $[19] = t10;
        $[20] = t12;
        $[21] = t5;
        $[22] = t7;
        $[23] = t13;
    } else {
        t13 = $[23];
    }
    const stats = t13;
    let t14;
    if ($[24] !== stats) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
            children: stats.map(_StudentAttendanceViewStatsMap)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 331,
            columnNumber: 11
        }, this);
        $[24] = stats;
        $[25] = t14;
    } else {
        t14 = $[25];
    }
    let t15;
    if ($[26] !== studentHistory?.records) {
        t15 = studentHistory?.records || [];
        $[26] = studentHistory?.records;
        $[27] = t15;
    } else {
        t15 = $[27];
    }
    let t16;
    if ($[28] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AttendanceHistoryTable, {
            records: t15
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 347,
            columnNumber: 11
        }, this);
        $[28] = t15;
        $[29] = t16;
    } else {
        t16 = $[29];
    }
    const t17 = user.section || "10-A";
    let t18;
    if ($[30] !== t17) {
        t18 = {
            role: "Student",
            section: t17
        };
        $[30] = t17;
        $[31] = t18;
    } else {
        t18 = $[31];
    }
    let t19;
    if ($[32] !== handleSubmitLeave || $[33] !== t18 || $[34] !== user.name) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "xl:col-span-2 flex flex-col",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveapplyform$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                applicantName: user.name,
                applicantMeta: t18,
                submittedTo: "your class teacher",
                onSubmit: handleSubmitLeave
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 367,
                columnNumber: 56
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 367,
            columnNumber: 11
        }, this);
        $[32] = handleSubmitLeave;
        $[33] = t18;
        $[34] = user.name;
        $[35] = t19;
    } else {
        t19 = $[35];
    }
    let t20;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2.5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                    size: 16,
                    className: "text-indigo-500"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 377,
                    columnNumber: 106
                }, this),
                "Leave History"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 377,
            columnNumber: 11
        }, this);
        $[36] = t20;
    } else {
        t20 = $[36];
    }
    let t21;
    if ($[37] !== myLeaves.length) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "px-5 py-4 border-b border-slate-200/60 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50",
            children: [
                t20,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[10px] font-bold bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-md uppercase tracking-wider",
                    children: [
                        myLeaves.length,
                        " Records"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 384,
                    columnNumber: 164
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 384,
            columnNumber: 11
        }, this);
        $[37] = myLeaves.length;
        $[38] = t21;
    } else {
        t21 = $[38];
    }
    let t22;
    if ($[39] !== myLeaves) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 overflow-y-auto max-h-[400px] no-scrollbar",
            children: myLeaves.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center justify-center h-full text-center py-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-12 h-12 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl flex items-center justify-center mb-4 shadow-sm",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                            size: 20,
                            className: "text-slate-400"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                            lineNumber: 392,
                            columnNumber: 350
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 392,
                        columnNumber: 187
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-bold text-slate-800 dark:text-slate-200",
                        children: "No requests found"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 392,
                        columnNumber: 409
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-slate-500 dark:text-slate-400 mt-1",
                        children: "Your leave history will appear here."
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 392,
                        columnNumber: 498
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 392,
                columnNumber: 103
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "divide-y divide-slate-100 dark:divide-slate-800/60",
                children: myLeaves.map(_StudentAttendanceViewMyLeavesMap)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 392,
                columnNumber: 610
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 392,
            columnNumber: 11
        }, this);
        $[39] = myLeaves;
        $[40] = t22;
    } else {
        t22 = $[40];
    }
    let t23;
    if ($[41] !== t21 || $[42] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm flex flex-col h-full overflow-hidden",
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 400,
            columnNumber: 11
        }, this);
        $[41] = t21;
        $[42] = t22;
        $[43] = t23;
    } else {
        t23 = $[43];
    }
    let t24;
    if ($[44] !== t19 || $[45] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 xl:grid-cols-3 gap-6",
            children: [
                t19,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 409,
            columnNumber: 11
        }, this);
        $[44] = t19;
        $[45] = t23;
        $[46] = t24;
    } else {
        t24 = $[46];
    }
    let t25;
    if ($[47] !== t14 || $[48] !== t16 || $[49] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6",
            children: [
                t14,
                t16,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 418,
            columnNumber: 11
        }, this);
        $[47] = t14;
        $[48] = t16;
        $[49] = t24;
        $[50] = t25;
    } else {
        t25 = $[50];
    }
    return t25;
}
_s1(StudentAttendanceView, "vgR1XUUZbI3cu/UZQLfe31SBA8Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"]
    ];
});
_c2 = StudentAttendanceView;
// Minimalist SaaS Status Badge
function _StudentAttendanceViewMyLeavesMap(r) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-5 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between gap-4 mb-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1",
                            children: [
                                r.from,
                                r.to && r.to !== r.from ? `  →  ${r.to}` : ""
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                            lineNumber: 431,
                            columnNumber: 171
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
                            status: r.status
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                            lineNumber: 431,
                            columnNumber: 315
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 431,
                    columnNumber: 166
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 431,
                columnNumber: 105
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60 mt-3 relative overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-0 top-0 bottom-0 w-1 bg-indigo-500/20"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 431,
                        columnNumber: 504
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-medium text-slate-600 dark:text-slate-400 leading-relaxed pl-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-semibold text-slate-500 dark:text-slate-400 mr-1",
                                children: "Reason:"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                                lineNumber: 431,
                                columnNumber: 668
                            }, this),
                            r.reason
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 431,
                        columnNumber: 575
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 431,
                columnNumber: 360
            }, this)
        ]
    }, r.id, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
        lineNumber: 431,
        columnNumber: 10
    }, this);
}
function _StudentAttendanceViewStatsMap(stat, i) {
    const a = ACCENTS[stat.accent];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-xl pl-4 pr-3 py-3 overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 transition-colors",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `absolute left-0 top-0 bottom-0 w-1 ${a.bar}`
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 435,
                columnNumber: 255
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${a.iconBg} ${a.icon}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(stat.icon, {
                    size: 17,
                    strokeWidth: 2.5
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                    lineNumber: 435,
                    columnNumber: 423
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 435,
                columnNumber: 321
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xl font-black text-slate-900 dark:text-white leading-none tracking-tight",
                        children: stat.value
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 435,
                        columnNumber: 495
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1.5 truncate",
                        children: stat.label
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 435,
                        columnNumber: 604
                    }, this),
                    stat.trend && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 truncate",
                        children: stat.trend
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                        lineNumber: 435,
                        columnNumber: 748
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
                lineNumber: 435,
                columnNumber: 470
            }, this)
        ]
    }, i, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
        lineNumber: 435,
        columnNumber: 10
    }, this);
}
function _StudentAttendanceViewUseAttendanceStore2(s_4) {
    return s_4.fetchMyAttendance;
}
function _StudentAttendanceViewUseAttendanceStore(s_3) {
    return s_3.studentHistory;
}
function _StudentAttendanceViewUseLeaveStore3(s_2) {
    return s_2.submitLeave;
}
function _StudentAttendanceViewUseLeaveStore2(s_1) {
    return s_1.fetchMyLeaves;
}
function _StudentAttendanceViewUseLeaveStore(s_0) {
    return s_0.myLeaves;
}
function _StudentAttendanceViewUseAuthStore(s) {
    return s.user;
}
function StatusBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "0d32d1579a7d61eafc346cc33d58744fa22d634de7e6605044f6fe7dd7493d53";
    }
    const { status } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            Pending: "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
            Approved: "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
            Denied: "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const map = t1;
    const t2 = `inline-flex shrink-0 font-bold px-2 py-0.5 rounded-[6px] text-[9px] uppercase tracking-wider border ${map[status] || map.Pending}`;
    let t3;
    if ($[2] !== status || $[3] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t2,
            children: status
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx",
            lineNumber: 481,
            columnNumber: 10
        }, this);
        $[2] = status;
        $[3] = t2;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    return t3;
}
_c3 = StatusBadge;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "RecordStatusPill");
__turbopack_context__.k.register(_c1, "AttendanceHistoryTable");
__turbopack_context__.k.register(_c2, "StudentAttendanceView");
__turbopack_context__.k.register(_c3, "StatusBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AttendanceChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/AreaChart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/Area.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/XAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/YAxis.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-client] (ecmascript)");
"use client";
;
;
;
;
// Backend trend rows look like { date: "2026-08-10T00:00:00.000Z", total,
// present, attendancePct }. Map to recharts' { name, rate } shape here so
// the chart component itself stays presentation-only.
function toChartSeries(rows) {
    return rows.map((r)=>({
            name: new Date(r.date).toLocaleDateString("en-US", {
                weekday: "short"
            }),
            rate: r.attendancePct
        }));
}
function AttendanceChart(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(14);
    if ($[0] !== "33e25710fafe6e8fbe666233d13fcc56e0ac2f104ea257b63b7c0f157f30e4fd") {
        for(let $i = 0; $i < 14; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "33e25710fafe6e8fbe666233d13fcc56e0ac2f104ea257b63b7c0f157f30e4fd";
    }
    const { data } = t0;
    if (!data || data.length === 0) {
        let t1;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-64 w-full items-center justify-center text-sm text-slate-400",
                children: "No attendance has been recorded yet."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
                lineNumber: 32,
                columnNumber: 12
            }, this);
            $[1] = t1;
        } else {
            t1 = $[1];
        }
        return t1;
    }
    let t1;
    if ($[2] !== data) {
        t1 = toChartSeries(data);
        $[2] = data;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const series = t1;
    let t2;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            top: 10,
            right: 10,
            left: -20,
            bottom: 0
        };
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                id: "colorRate",
                x1: "0",
                y1: "0",
                x2: "0",
                y2: "1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                        offset: "5%",
                        stopColor: "#3454d1",
                        stopOpacity: 0.22
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
                        lineNumber: 63,
                        columnNumber: 75
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                        offset: "95%",
                        stopColor: "#3454d1",
                        stopOpacity: 0
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
                        lineNumber: 63,
                        columnNumber: 134
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
                lineNumber: 63,
                columnNumber: 16
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
            lineNumber: 63,
            columnNumber: 10
        }, this);
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartesianGrid"], {
            strokeDasharray: "3 3",
            vertical: false,
            stroke: "#eef1f6"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
            lineNumber: 64,
            columnNumber: 10
        }, this);
        $[5] = t3;
        $[6] = t4;
    } else {
        t3 = $[5];
        t4 = $[6];
    }
    let t5;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["XAxis"], {
            dataKey: "name",
            axisLine: false,
            tickLine: false,
            stroke: "#8891a8",
            style: {
                fontSize: "12px",
                fontFamily: "var(--font-mono)"
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
            lineNumber: 73,
            columnNumber: 10
        }, this);
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = [
            80,
            100
        ];
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAxis"], {
            domain: t6,
            axisLine: false,
            tickLine: false,
            stroke: "#8891a8",
            style: {
                fontSize: "12px",
                fontFamily: "var(--font-mono)"
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    let t8;
    let t9;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
            contentStyle: {
                background: "#fff",
                border: "1px solid #e1e5ee",
                borderRadius: "8px",
                fontFamily: "var(--font-body)"
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
            lineNumber: 101,
            columnNumber: 10
        }, this);
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Area"], {
            type: "monotone",
            dataKey: "rate",
            stroke: "#3454d1",
            strokeWidth: 2.5,
            fillOpacity: 1,
            fill: "url(#colorRate)",
            name: "Attendance %"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
            lineNumber: 107,
            columnNumber: 10
        }, this);
        $[10] = t8;
        $[11] = t9;
    } else {
        t8 = $[10];
        t9 = $[11];
    }
    let t10;
    if ($[12] !== series) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-64 w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                width: "100%",
                height: "100%",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AreaChart"], {
                    data: series,
                    margin: t2,
                    children: [
                        t3,
                        t4,
                        t5,
                        t7,
                        t8,
                        t9
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
                    lineNumber: 116,
                    columnNumber: 88
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
                lineNumber: 116,
                columnNumber: 40
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx",
            lineNumber: 116,
            columnNumber: 11
        }, this);
        $[12] = series;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    return t10;
}
_c = AttendanceChart;
var _c;
__turbopack_context__.k.register(_c, "AttendanceChart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PrincipalAttendanceView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/use-leave-store.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useAttendanceStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveinbox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Leaveinbox.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$AttendanceChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/AttendanceChart.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$SectionRosterBrowser$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/SectionRosterBrowser.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-check.mjs [app-client] (ecmascript) <export default as UserCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.mjs [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.mjs [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell.mjs [app-client] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.mjs [app-client] (ecmascript) <export default as Activity>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function PrincipalAttendanceView() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(50);
    if ($[0] !== "475da4571f071a51a7deb01c5bd1f680dbdcd0ab2e3d85908267068ab3a43d8f") {
        for(let $i = 0; $i < 50; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "475da4571f071a51a7deb01c5bd1f680dbdcd0ab2e3d85908267068ab3a43d8f";
    }
    const inbox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_PrincipalAttendanceViewUseLeaveStore);
    const fetchInbox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_PrincipalAttendanceViewUseLeaveStore2);
    const approveLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_PrincipalAttendanceViewUseLeaveStore3);
    const denyLeave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"])(_PrincipalAttendanceViewUseLeaveStore4);
    const schoolTrend = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_PrincipalAttendanceViewUseAttendanceStore);
    const fetchSchoolTrend = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_PrincipalAttendanceViewUseAttendanceStore2);
    const schoolStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_PrincipalAttendanceViewUseAttendanceStore3);
    const fetchSchoolStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_PrincipalAttendanceViewUseAttendanceStore4);
    const sections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_PrincipalAttendanceViewUseAttendanceStore5);
    const isLoadingSections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_PrincipalAttendanceViewUseAttendanceStore6);
    const fetchSchoolSections = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"])(_PrincipalAttendanceViewUseAttendanceStore7);
    let t0;
    let t1;
    if ($[1] !== fetchInbox || $[2] !== fetchSchoolSections || $[3] !== fetchSchoolStats || $[4] !== fetchSchoolTrend) {
        t0 = ({
            "PrincipalAttendanceView[useEffect()]": ()=>{
                fetchInbox();
                fetchSchoolTrend();
                fetchSchoolStats();
                fetchSchoolSections();
            }
        })["PrincipalAttendanceView[useEffect()]"];
        t1 = [
            fetchInbox,
            fetchSchoolTrend,
            fetchSchoolStats,
            fetchSchoolSections
        ];
        $[1] = fetchInbox;
        $[2] = fetchSchoolSections;
        $[3] = fetchSchoolStats;
        $[4] = fetchSchoolTrend;
        $[5] = t0;
        $[6] = t1;
    } else {
        t0 = $[5];
        t1 = $[6];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    const t2 = schoolStats ? String(schoolStats.totalTeachers) : "\u2014";
    const t3 = schoolStats ? `${schoolStats.totalSections} sections` : "";
    let t4;
    if ($[7] !== t2 || $[8] !== t3) {
        t4 = {
            label: "Total Teachers",
            value: t2,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
            accent: "blue",
            trend: t3
        };
        $[7] = t2;
        $[8] = t3;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    const t5 = schoolStats ? String(schoolStats.teachersMarkedToday) : "\u2014";
    let t6;
    if ($[10] !== t5) {
        t6 = {
            label: "Marked Today",
            value: t5,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__["UserCheck"],
            accent: "emerald",
            trend: "Have taken attendance"
        };
        $[10] = t5;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== schoolStats) {
        t7 = schoolStats ? schoolStats.totalStudents.toLocaleString() : "\u2014";
        $[12] = schoolStats;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== t7) {
        t8 = {
            label: "Total Students",
            value: t7,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
            accent: "indigo",
            trend: "Active enrollment"
        };
        $[14] = t7;
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    const t9 = schoolStats ? `${schoolStats.avgAttendancePct7d}%` : "\u2014";
    let t10;
    if ($[16] !== t9) {
        t10 = {
            label: "Avg Attendance",
            value: t9,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
            accent: "violet",
            trend: "Last 7 days"
        };
        $[16] = t9;
        $[17] = t10;
    } else {
        t10 = $[17];
    }
    let t11;
    if ($[18] !== t10 || $[19] !== t4 || $[20] !== t6 || $[21] !== t8) {
        t11 = [
            t4,
            t6,
            t8,
            t10
        ];
        $[18] = t10;
        $[19] = t4;
        $[20] = t6;
        $[21] = t8;
        $[22] = t11;
    } else {
        t11 = $[22];
    }
    const stats = t11;
    let t12;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            blue: {
                icon: "text-blue-600 dark:text-blue-400",
                iconBg: "bg-blue-50 dark:bg-blue-500/15",
                bar: "bg-blue-500"
            },
            emerald: {
                icon: "text-emerald-600 dark:text-emerald-400",
                iconBg: "bg-emerald-50 dark:bg-emerald-500/15",
                bar: "bg-emerald-500"
            },
            indigo: {
                icon: "text-indigo-600 dark:text-indigo-400",
                iconBg: "bg-indigo-50 dark:bg-indigo-500/15",
                bar: "bg-indigo-500"
            },
            violet: {
                icon: "text-violet-600 dark:text-violet-400",
                iconBg: "bg-violet-50 dark:bg-violet-500/15",
                bar: "bg-violet-500"
            }
        };
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    const ACCENTS = t12;
    let t13;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = [
            {
                id: 1,
                title: "Low Attendance: Grade 10-B",
                desc: "Current attendance is 72% (below 75% threshold).",
                time: "10 mins ago",
                type: "warning"
            },
            {
                id: 2,
                title: "Unmarked Registers",
                desc: "3 teachers have not submitted morning attendance.",
                time: "1 hour ago",
                type: "alert"
            },
            {
                id: 3,
                title: "Staff Shortage",
                desc: "Science department has 2 teachers on unexpected leave.",
                time: "2 hours ago",
                type: "warning"
            }
        ];
        $[24] = t13;
    } else {
        t13 = $[24];
    }
    const criticalAlerts = t13;
    let t14;
    if ($[25] !== stats) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
            children: stats.map({
                "PrincipalAttendanceView[stats.map()]": (stat, i)=>{
                    const a = ACCENTS[stat.accent];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-xl pl-4 pr-3 py-3 overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `absolute left-0 top-0 bottom-0 w-1 ${a.bar}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                lineNumber: 194,
                                columnNumber: 263
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${a.iconBg} ${a.icon}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(stat.icon, {
                                    size: 17,
                                    strokeWidth: 2.5
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                    lineNumber: 194,
                                    columnNumber: 431
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                lineNumber: 194,
                                columnNumber: 329
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xl font-black text-slate-900 dark:text-white leading-none tracking-tight",
                                        children: stat.value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                        lineNumber: 194,
                                        columnNumber: 503
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1.5 truncate",
                                        children: stat.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                        lineNumber: 194,
                                        columnNumber: 612
                                    }, this),
                                    stat.trend && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 truncate",
                                        children: stat.trend
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                        lineNumber: 194,
                                        columnNumber: 756
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                lineNumber: 194,
                                columnNumber: 478
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                        lineNumber: 194,
                        columnNumber: 18
                    }, this);
                }
            }["PrincipalAttendanceView[stats.map()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 191,
            columnNumber: 11
        }, this);
        $[25] = stats;
        $[26] = t14;
    } else {
        t14 = $[26];
    }
    let t15;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between mb-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-base font-bold text-slate-900 dark:text-white flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                size: 18,
                                className: "text-indigo-500"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                                lineNumber: 204,
                                columnNumber: 163
                            }, this),
                            " School-wide Trends"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                        lineNumber: 204,
                        columnNumber: 72
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-slate-500 dark:text-slate-400 mt-1",
                        children: "Daily attendance percentages for the current week"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                        lineNumber: 204,
                        columnNumber: 237
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                lineNumber: 204,
                columnNumber: 67
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 204,
            columnNumber: 11
        }, this);
        $[27] = t15;
    } else {
        t15 = $[27];
    }
    const t16 = schoolTrend?.length ? schoolTrend : undefined;
    let t17;
    if ($[28] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "xl:col-span-2 dashboard-card bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-5 flex flex-col h-full",
            children: [
                t15,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-h-[250px]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$AttendanceChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        data: t16
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                        lineNumber: 212,
                        columnNumber: 220
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                    lineNumber: 212,
                    columnNumber: 182
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 212,
            columnNumber: 11
        }, this);
        $[28] = t16;
        $[29] = t17;
    } else {
        t17 = $[29];
    }
    let t18;
    if ($[30] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                            size: 16,
                            className: "text-rose-500"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                            lineNumber: 220,
                            columnNumber: 239
                        }, this),
                        " Action Required"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                    lineNumber: 220,
                    columnNumber: 150
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 text-[10px] font-bold px-2 py-0.5 rounded-full",
                    children: [
                        criticalAlerts.length,
                        " New"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                    lineNumber: 220,
                    columnNumber: 304
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 220,
            columnNumber: 11
        }, this);
        $[30] = t18;
    } else {
        t18 = $[30];
    }
    let t19;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dashboard-card bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm flex flex-col h-full overflow-hidden",
            children: [
                t18,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-5 flex-1 space-y-4 overflow-y-auto max-h-[300px] no-scrollbar",
                    children: criticalAlerts.map(_PrincipalAttendanceViewCriticalAlertsMap)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                    lineNumber: 227,
                    columnNumber: 180
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 227,
            columnNumber: 11
        }, this);
        $[31] = t19;
    } else {
        t19 = $[31];
    }
    let t20;
    if ($[32] !== t17) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 xl:grid-cols-3 gap-6",
            children: [
                t17,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 234,
            columnNumber: 11
        }, this);
        $[32] = t17;
        $[33] = t20;
    } else {
        t20 = $[33];
    }
    let t21;
    if ($[34] !== isLoadingSections || $[35] !== sections) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$SectionRosterBrowser$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            sections: sections,
            isLoading: isLoadingSections
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 242,
            columnNumber: 11
        }, this);
        $[34] = isLoadingSections;
        $[35] = sections;
        $[36] = t21;
    } else {
        t21 = $[36];
    }
    let t22;
    if ($[37] !== approveLeave) {
        t22 = ({
            "PrincipalAttendanceView[<LeaveInbox>.onApprove]": (id)=>approveLeave(id)
        })["PrincipalAttendanceView[<LeaveInbox>.onApprove]"];
        $[37] = approveLeave;
        $[38] = t22;
    } else {
        t22 = $[38];
    }
    let t23;
    if ($[39] !== denyLeave) {
        t23 = ({
            "PrincipalAttendanceView[<LeaveInbox>.onDeny]": (id_0)=>denyLeave(id_0)
        })["PrincipalAttendanceView[<LeaveInbox>.onDeny]"];
        $[39] = denyLeave;
        $[40] = t23;
    } else {
        t23 = $[40];
    }
    let t24;
    if ($[41] !== inbox || $[42] !== t22 || $[43] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dashboard-card bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Leaveinbox$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                title: "Staff Leave Approvals",
                subtitle: "Pending requests across all departments",
                requests: inbox,
                onApprove: t22,
                onDeny: t23
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                lineNumber: 271,
                columnNumber: 154
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 271,
            columnNumber: 11
        }, this);
        $[41] = inbox;
        $[42] = t22;
        $[43] = t23;
        $[44] = t24;
    } else {
        t24 = $[44];
    }
    let t25;
    if ($[45] !== t14 || $[46] !== t20 || $[47] !== t21 || $[48] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6",
            children: [
                t14,
                t20,
                t21,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
            lineNumber: 281,
            columnNumber: 11
        }, this);
        $[45] = t14;
        $[46] = t20;
        $[47] = t21;
        $[48] = t24;
        $[49] = t25;
    } else {
        t25 = $[49];
    }
    return t25;
}
_s(PrincipalAttendanceView, "uTxQrBE2Rlwj9oRfX62k3UOmRoA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$use$2d$leave$2d$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useAttendanceStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAttendanceStore"]
    ];
});
_c = PrincipalAttendanceView;
function _PrincipalAttendanceViewCriticalAlertsMap(alert) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-3 items-start group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `mt-0.5 p-2 rounded-full shrink-0 ${alert.type === "alert" ? "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400" : "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                    size: 14,
                    strokeWidth: 2.5
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                    lineNumber: 293,
                    columnNumber: 291
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                lineNumber: 293,
                columnNumber: 71
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-xs font-bold text-slate-800 dark:text-slate-200",
                        children: alert.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                        lineNumber: 293,
                        columnNumber: 347
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug",
                        children: alert.desc
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                        lineNumber: 293,
                        columnNumber: 434
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[9px] font-semibold text-slate-400 dark:text-slate-500 mt-1.5 block uppercase tracking-wider",
                        children: alert.time
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                        lineNumber: 293,
                        columnNumber: 532
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
                lineNumber: 293,
                columnNumber: 342
            }, this)
        ]
    }, alert.id, true, {
        fileName: "[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx",
        lineNumber: 293,
        columnNumber: 10
    }, this);
}
function _PrincipalAttendanceViewUseAttendanceStore7(s_9) {
    return s_9.fetchSchoolSections;
}
function _PrincipalAttendanceViewUseAttendanceStore6(s_8) {
    return s_8.isLoadingSections;
}
function _PrincipalAttendanceViewUseAttendanceStore5(s_7) {
    return s_7.sections;
}
function _PrincipalAttendanceViewUseAttendanceStore4(s_6) {
    return s_6.fetchSchoolStats;
}
function _PrincipalAttendanceViewUseAttendanceStore3(s_5) {
    return s_5.schoolStats;
}
function _PrincipalAttendanceViewUseAttendanceStore2(s_4) {
    return s_4.fetchSchoolTrend;
}
function _PrincipalAttendanceViewUseAttendanceStore(s_3) {
    return s_3.schoolTrend;
}
function _PrincipalAttendanceViewUseLeaveStore4(s_2) {
    return s_2.denyLeave;
}
function _PrincipalAttendanceViewUseLeaveStore3(s_1) {
    return s_1.approveLeave;
}
function _PrincipalAttendanceViewUseLeaveStore2(s_0) {
    return s_0.fetchInbox;
}
function _PrincipalAttendanceViewUseLeaveStore(s) {
    return s.inbox;
}
var _c;
__turbopack_context__.k.register(_c, "PrincipalAttendanceView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/dashboard/attendance/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AttendancePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/PageWrapper.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/attendance.utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/authStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Teacherattendancepage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Teacherattendancepage.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Studentattendanceview$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Studentattendanceview.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Principalattendanceview$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/attendance/components/Principalattendanceview.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function AttendancePage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(16);
    if ($[0] !== "7435b611c63d9dc3781a95e8cb3a13a719be5a7bcb794084201ad4fbae3e22cf") {
        for(let $i = 0; $i < 16; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7435b611c63d9dc3781a95e8cb3a13a719be5a7bcb794084201ad4fbae3e22cf";
    }
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])(_AttendancePageUseAuthStore);
    if (!user) {
        let t0;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-slate-500",
                children: "Loading…"
            }, void 0, false, {
                fileName: "[project]/src/app/dashboard/attendance/page.jsx",
                lineNumber: 23,
                columnNumber: 12
            }, this);
            $[1] = t0;
        } else {
            t0 = $[1];
        }
        return t0;
    }
    let t0;
    if ($[2] !== user.role) {
        t0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$attendance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getScopeForBackendRole"])(user.role) || "class";
        $[2] = user.role;
        $[3] = t0;
    } else {
        t0 = $[3];
    }
    const scope = t0;
    let t1;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-2xl font-display font-bold text-foreground tracking-tight",
            children: "Attendance"
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/attendance/page.jsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    let t2;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t1,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-slate-400 dark:text-slate-500 mt-1",
                        children: [
                            "Dashboard ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mx-1",
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/src/app/dashboard/attendance/page.jsx",
                                lineNumber: 48,
                                columnNumber: 178
                            }, this),
                            " Attendance"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/dashboard/attendance/page.jsx",
                        lineNumber: 48,
                        columnNumber: 105
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/dashboard/attendance/page.jsx",
                lineNumber: 48,
                columnNumber: 96
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/attendance/page.jsx",
            lineNumber: 48,
            columnNumber: 10
        }, this);
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== scope) {
        t3 = scope === "self" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Studentattendanceview$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/src/app/dashboard/attendance/page.jsx",
            lineNumber: 55,
            columnNumber: 30
        }, this);
        $[6] = scope;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== scope) {
        t4 = scope === "class" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Teacherattendancepage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/src/app/dashboard/attendance/page.jsx",
            lineNumber: 63,
            columnNumber: 31
        }, this);
        $[8] = scope;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    let t5;
    if ($[10] !== scope) {
        t5 = scope === "school" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$attendance$2f$components$2f$Principalattendanceview$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/src/app/dashboard/attendance/page.jsx",
            lineNumber: 71,
            columnNumber: 32
        }, this);
        $[10] = scope;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[12] !== t3 || $[13] !== t4 || $[14] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            children: [
                t2,
                t3,
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/dashboard/attendance/page.jsx",
            lineNumber: 79,
            columnNumber: 10
        }, this);
        $[12] = t3;
        $[13] = t4;
        $[14] = t5;
        $[15] = t6;
    } else {
        t6 = $[15];
    }
    return t6;
}
_s(AttendancePage, "QOrrLxs+Izd52YXL1Bl0ukUVr1c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"]
    ];
});
_c = AttendancePage;
function _AttendancePageUseAuthStore(s) {
    return s.user;
}
var _c;
__turbopack_context__.k.register(_c, "AttendancePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0z3o7lm._.js.map