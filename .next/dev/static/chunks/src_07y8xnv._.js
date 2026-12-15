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
"[project]/src/components/pages/dashboard/dashboardpage/helpers.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ROLE_LABEL",
    ()=>ROLE_LABEL,
    "buildPrincipalStats",
    ()=>buildPrincipalStats,
    "buildStudentStats",
    ()=>buildStudentStats,
    "buildTeacherStats",
    ()=>buildTeacherStats,
    "containerVariants",
    ()=>containerVariants,
    "getQuickActions",
    ()=>getQuickActions,
    "greeting",
    ()=>greeting,
    "itemVariants",
    ()=>itemVariants,
    "todayISO",
    ()=>todayISO,
    "todayLabel",
    ()=>todayLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-client] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs [app-client] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.mjs [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-client] (ecmascript) <export default as Layers>");
;
function greeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
}
const todayLabel = ()=>new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });
const todayISO = ()=>new Date().toISOString().split("T")[0];
const ROLE_LABEL = {
    SUPER_ADMIN: "Administrator",
    SCHOOL: "Principal",
    TEACHER: "Teacher",
    STUDENT: "Student",
    STAFF: "Staff"
};
const containerVariants = {
    hidden: {
        opacity: 0
    },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};
const itemVariants = {
    hidden: {
        opacity: 0,
        y: 12
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            ease: "easeOut"
        }
    }
};
/* ---------------------------- quick actions ---------------------------- */ const STUDENT_ACTIONS = [
    {
        href: "/dashboard/attendance",
        label: "My Attendance",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
        tone: "green"
    },
    {
        href: "/dashboard/academics",
        label: "Homework",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
        tone: "violet"
    },
    {
        href: "/dashboard/events",
        label: "Events",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
        tone: "blue"
    },
    {
        href: "/dashboard/academics",
        label: "Timetable",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
        tone: "orange"
    }
];
const TEACHER_ACTIONS = [
    {
        href: "/dashboard/attendance",
        label: "Take Attendance",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
        tone: "green"
    },
    {
        href: "/dashboard/academics",
        label: "Post Homework",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
        tone: "violet"
    },
    {
        href: "/dashboard/exams",
        label: "Enter Marks",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
        tone: "blue"
    },
    {
        href: "/dashboard/events",
        label: "Events",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
        tone: "orange"
    }
];
const PRINCIPAL_ACTIONS = [
    {
        href: "/dashboard/insert",
        label: "Add People",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        tone: "violet"
    },
    {
        href: "/dashboard/attendance",
        label: "Attendance",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
        tone: "green"
    },
    {
        href: "/dashboard/academics",
        label: "Academics",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
        tone: "blue"
    },
    {
        href: "/dashboard/exams",
        label: "Exams",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
        tone: "orange"
    }
];
function getQuickActions(isStudent, isTeacher) {
    if (isStudent) return STUDENT_ACTIONS;
    if (isTeacher) return TEACHER_ACTIONS;
    return PRINCIPAL_ACTIONS;
}
function buildStudentStats(data, studentDerived) {
    const a = data.attendance;
    return [
        {
            label: "My Attendance",
            value: a ? `${a.attendancePct}%` : "—",
            sub: a ? `${a.present}/${a.total} periods present` : "No records yet",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
            tone: "green"
        },
        {
            label: "Present Periods",
            value: a ? String(a.present) : "—",
            sub: a ? `${a.absent} absent · ${a.late} late` : "—",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
            tone: "violet"
        },
        {
            label: "Absent / Late",
            value: a ? String(a.absent + a.late) : "—",
            sub: a ? `${a.absent} absent · ${a.late} late` : "—",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
            tone: "orange"
        },
        {
            label: "Homework Pending",
            value: String(studentDerived.pendingHw),
            sub: `${(data.homework || []).length} total assigned`,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
            tone: "blue"
        }
    ];
}
function buildTeacherStats(data, teacherDerived) {
    return [
        {
            label: "My Classes",
            value: String(teacherDerived.classes),
            sub: `${teacherDerived.subjects} subject${teacherDerived.subjects === 1 ? "" : "s"} taught`,
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
            tone: "violet"
        },
        {
            label: "Classes Today",
            value: String((data.summaries || []).length),
            sub: "Sections on your timetable",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
            tone: "blue"
        },
        {
            label: "Present Rate Today",
            value: teacherDerived.presentRate == null ? "—" : `${teacherDerived.presentRate}%`,
            sub: teacherDerived.presentRate == null ? "Not marked yet" : "Across your sections",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
            tone: "green"
        },
        {
            label: "Homework Posted",
            value: String(teacherDerived.homework),
            sub: "Active assignments",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
            tone: "orange"
        }
    ];
}
function buildPrincipalStats(data) {
    const s = data.schoolStats;
    return [
        {
            label: "Total Students",
            value: s ? s.totalStudents.toLocaleString("en-IN") : "—",
            sub: s ? `${s.totalSections} sections` : "—",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
            tone: "violet"
        },
        {
            label: "Teachers",
            value: s ? String(s.totalTeachers) : "—",
            sub: s ? `${s.teachersMarkedToday} active today` : "—",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
            tone: "blue"
        },
        {
            label: "Avg Attendance",
            value: s ? `${s.avgAttendancePct7d}%` : "—",
            sub: "Last 7 days",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
            tone: "green"
        },
        {
            label: "Sections",
            value: s ? String(s.totalSections) : "—",
            sub: "Active classes",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
            tone: "orange"
        }
    ];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CardPagination",
    ()=>CardPagination,
    "DashboardHeader",
    ()=>DashboardHeader,
    "EmptyRow",
    ()=>EmptyRow,
    "PanelHeader",
    ()=>PanelHeader,
    "QuickAction",
    ()=>QuickAction,
    "QuickActionsBar",
    ()=>QuickActionsBar,
    "StatCard",
    ()=>StatCard,
    "StatsGrid",
    ()=>StatsGrid,
    "UpcomingEvents",
    ()=>UpcomingEvents,
    "usePagedItems",
    ()=>usePagedItems
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2d$3$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock-3.mjs [app-client] (ecmascript) <export default as Clock3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sunset$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sunset$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sunset.mjs [app-client] (ecmascript) <export default as Sunset>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/building-2.mjs [app-client] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/helpers.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
// components/pages/dashboard/dashboardpage/sharedUI.jsx
"use client";
;
;
;
;
;
;
function usePagedItems(items = [], pageSize = 3) {
    _s();
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePagedItems.useEffect": ()=>{
            if (page > pageCount - 1) setPage(0);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["usePagedItems.useEffect"], [
        pageCount
    ]);
    const pageItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "usePagedItems.useMemo[pageItems]": ()=>items.slice(page * pageSize, page * pageSize + pageSize)
    }["usePagedItems.useMemo[pageItems]"], [
        items,
        page,
        pageSize
    ]);
    return {
        page,
        pageCount,
        pageItems,
        next: ()=>setPage((p)=>Math.min(pageCount - 1, p + 1)),
        prev: ()=>setPage((p)=>Math.max(0, p - 1)),
        setPage
    };
}
_s(usePagedItems, "FYEYzqq2duQpZesRigKKbXcUsEE=");
function CardPagination(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { page, pageCount, onPrev, onNext, className: t1 } = t0;
    const className = t1 === undefined ? "" : t1;
    if (pageCount <= 1) {
        return null;
    }
    const t2 = `flex items-center justify-center gap-1.5 pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 ${className}`;
    const t3 = page === 0;
    let t4;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
            size: 13
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[1] = t4;
    } else {
        t4 = $[1];
    }
    let t5;
    if ($[2] !== onPrev || $[3] !== t3) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: onPrev,
            disabled: t3,
            "aria-label": "Previous page",
            className: "flex h-6 w-6 items-center justify-center rounded-full text-slate-400 dark:text-slate-500 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-colors",
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 68,
            columnNumber: 10
        }, this);
        $[2] = onPrev;
        $[3] = t3;
        $[4] = t5;
    } else {
        t5 = $[4];
    }
    let t6;
    if ($[5] !== pageCount) {
        t6 = Array.from({
            length: pageCount
        });
        $[5] = pageCount;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    let t7;
    if ($[7] !== page || $[8] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1",
            children: t6.map({
                "CardPagination[(anonymous)()]": (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `h-1.5 rounded-full transition-all duration-300 ${i === page ? "w-4 bg-primary" : "w-1.5 bg-slate-200 dark:bg-slate-700"}`
                    }, i, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                        lineNumber: 88,
                        columnNumber: 52
                    }, this)
            }["CardPagination[(anonymous)()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 87,
            columnNumber: 10
        }, this);
        $[7] = page;
        $[8] = t6;
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    const t8 = page === pageCount - 1;
    let t9;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
            size: 13
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 99,
            columnNumber: 10
        }, this);
        $[10] = t9;
    } else {
        t9 = $[10];
    }
    let t10;
    if ($[11] !== onNext || $[12] !== t8) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: onNext,
            disabled: t8,
            "aria-label": "Next page",
            className: "flex h-6 w-6 items-center justify-center rounded-full text-slate-400 dark:text-slate-500 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-colors",
            children: t9
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 106,
            columnNumber: 11
        }, this);
        $[11] = onNext;
        $[12] = t8;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] !== t10 || $[15] !== t2 || $[16] !== t5 || $[17] !== t7) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            children: [
                t5,
                t7,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 115,
            columnNumber: 11
        }, this);
        $[14] = t10;
        $[15] = t2;
        $[16] = t5;
        $[17] = t7;
        $[18] = t11;
    } else {
        t11 = $[18];
    }
    return t11;
}
_c = CardPagination;
/* ---------------------------- StatCard ---------------------------- */ // Accent color per tone, used for the left rail. Kept local so this file
// has no new cross-file dependency — swap these hexes if your design
// tokens differ.
const STAT_ACCENT = {
    violet: "#6366F1",
    green: "#10B981",
    orange: "#F59E0B",
    blue: "#3B82F6"
};
function StatCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(25);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 25; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { label, value, sub, icon: Icon, tone: t1 } = t0;
    const tone = t1 === undefined ? "violet" : t1;
    const accent = STAT_ACCENT[tone] || STAT_ACCENT.violet;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            y: -2
        };
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const t3 = `3px solid ${accent}`;
    let t4;
    if ($[2] !== t3) {
        t4 = {
            borderTop: "3x solid blue",
            borderLeft: t3
        };
        $[2] = t3;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] !== label) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 178,
            columnNumber: 10
        }, this);
        $[4] = label;
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== value) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-2xl font-mono font-semibold text-foreground mt-2 truncate",
            children: value
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 186,
            columnNumber: 10
        }, this);
        $[6] = value;
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== sub) {
        t7 = sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs font-medium text-slate-500 dark:text-slate-400 block mt-1.5 truncate",
            children: sub
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 194,
            columnNumber: 16
        }, this) : null;
        $[8] = sub;
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    let t8;
    if ($[10] !== t5 || $[11] !== t6 || $[12] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-w-0",
            children: [
                t5,
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 202,
            columnNumber: 10
        }, this);
        $[10] = t5;
        $[11] = t6;
        $[12] = t7;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    const t9 = `stat-icon-box stat-icon-${tone}`;
    let t10;
    if ($[14] !== Icon) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
            size: 20
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 213,
            columnNumber: 11
        }, this);
        $[14] = Icon;
        $[15] = t10;
    } else {
        t10 = $[15];
    }
    let t11;
    if ($[16] !== t10 || $[17] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            children: t10
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[16] = t10;
        $[17] = t9;
        $[18] = t11;
    } else {
        t11 = $[18];
    }
    let t12;
    if ($[19] !== t11 || $[20] !== t8) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start justify-between gap-3",
            children: [
                t8,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 230,
            columnNumber: 11
        }, this);
        $[19] = t11;
        $[20] = t8;
        $[21] = t12;
    } else {
        t12 = $[21];
    }
    let t13;
    if ($[22] !== t12 || $[23] !== t4) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            variants: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["itemVariants"],
            whileHover: t2,
            style: t4,
            className: "report-card !border-t-0 p-5 pt-5 pl-4 shadow-sm hover:shadow-md transition-all duration-200 rounded-l-md",
            children: t12
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 239,
            columnNumber: 11
        }, this);
        $[22] = t12;
        $[23] = t4;
        $[24] = t13;
    } else {
        t13 = $[24];
    }
    return t13;
}
_c1 = StatCard;
function PanelHeader(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(14);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 14; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { title, subtitle, href, action } = t0;
    let t1;
    if ($[1] !== title) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-base font-display font-semibold text-foreground",
            children: title
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 267,
            columnNumber: 10
        }, this);
        $[1] = title;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== subtitle) {
        t2 = subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-slate-400 dark:text-slate-500 mt-0.5",
            children: subtitle
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 275,
            columnNumber: 21
        }, this) : null;
        $[3] = subtitle;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== t1 || $[6] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t1,
                t2
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 283,
            columnNumber: 10
        }, this);
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== action || $[9] !== href) {
        t4 = href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: href,
            className: "shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-1.5 transition-all dash-focus rounded-md",
            children: [
                action || "View",
                " ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                    size: 13
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                    lineNumber: 292,
                    columnNumber: 192
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 292,
            columnNumber: 17
        }, this) : null;
        $[8] = action;
        $[9] = href;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    let t5;
    if ($[11] !== t3 || $[12] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-4 flex items-start justify-between gap-3",
            children: [
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 301,
            columnNumber: 10
        }, this);
        $[11] = t3;
        $[12] = t4;
        $[13] = t5;
    } else {
        t5 = $[13];
    }
    return t5;
}
_c2 = PanelHeader;
function QuickAction(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { href, label, icon: Icon, tone: t1 } = t0;
    const tone = t1 === undefined ? "violet" : t1;
    const t2 = `stat-icon-box stat-icon-${tone} !h-8 !w-8 !rounded-lg`;
    let t3;
    if ($[1] !== Icon) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
            size: 15
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 331,
            columnNumber: 10
        }, this);
        $[1] = Icon;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    let t4;
    if ($[3] !== t2 || $[4] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t2,
            children: t3
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 339,
            columnNumber: 10
        }, this);
        $[3] = t2;
        $[4] = t3;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] !== label) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 348,
            columnNumber: 10
        }, this);
        $[6] = label;
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
            size: 13,
            className: "ml-auto text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 356,
            columnNumber: 10
        }, this);
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] !== t4 || $[10] !== t5) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 hover:border-primary/50 hover:shadow-sm transition-all",
            children: [
                t4,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 363,
            columnNumber: 10
        }, this);
        $[9] = t4;
        $[10] = t5;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] !== href || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: href,
            className: "group",
            children: t7
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 372,
            columnNumber: 10
        }, this);
        $[12] = href;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    return t8;
}
_c3 = QuickAction;
function QuickActionsBar(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { actions } = t0;
    let t1;
    if ($[1] !== actions) {
        t1 = actions.map(_QuickActionsBarActionsMap);
        $[1] = actions;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center gap-2.5",
            children: t1
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 402,
            columnNumber: 10
        }, this);
        $[3] = t1;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    return t2;
}
_c4 = QuickActionsBar;
/* ---------------------------- EmptyRow ---------------------------- */ function _QuickActionsBarActionsMap(a) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(QuickAction, {
        ...a
    }, a.href + a.label, false, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
        lineNumber: 413,
        columnNumber: 10
    }, this);
}
function EmptyRow(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { children } = t0;
    let t1;
    if ($[1] !== children) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-slate-400 dark:text-slate-500 py-6 text-center",
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 428,
            columnNumber: 10
        }, this);
        $[1] = children;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
}
_c5 = EmptyRow;
function UpcomingEvents(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(20);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 20; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { events, compact: t1 } = t0;
    const compact = t1 === undefined ? false : t1;
    let t2;
    if ($[1] !== events) {
        t2 = events || [];
        $[1] = events;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const list = t2;
    const { page, pageCount, pageItems, next, prev } = usePagedItems(list, compact ? 4 : 4);
    let t3;
    let t4;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = {
            borderTop: "3px solid #6366F1"
        };
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PanelHeader, {
            title: "Upcoming events",
            subtitle: "Next dates on the school calendar",
            href: "/dashboard/events"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 474,
            columnNumber: 10
        }, this);
        $[3] = t3;
        $[4] = t4;
    } else {
        t3 = $[3];
        t4 = $[4];
    }
    let t5;
    if ($[5] !== list.length) {
        t5 = list.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EmptyRow, {
            children: "No upcoming events scheduled."
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 483,
            columnNumber: 31
        }, this);
        $[5] = list.length;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] !== pageItems) {
        t6 = pageItems.map(_UpcomingEventsPageItemsMap);
        $[7] = pageItems;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] !== t5 || $[10] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-2.5 min-h-[1px]",
            children: [
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 499,
            columnNumber: 10
        }, this);
        $[9] = t5;
        $[10] = t6;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] !== next || $[13] !== page || $[14] !== pageCount || $[15] !== prev) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardPagination, {
            page: page,
            pageCount: pageCount,
            onPrev: prev,
            onNext: next
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 508,
            columnNumber: 10
        }, this);
        $[12] = next;
        $[13] = page;
        $[14] = pageCount;
        $[15] = prev;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== t7 || $[18] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "report-card p-5 pt-6 shadow-sm",
            style: t3,
            children: [
                t4,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 519,
            columnNumber: 10
        }, this);
        $[17] = t7;
        $[18] = t8;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    return t9;
}
_s1(UpcomingEvents, "Wk6APJ5ovPJ7VP0+d3O5PjIRIsA=", false, function() {
    return [
        usePagedItems
    ];
});
_c6 = UpcomingEvents;
/* ---------------------------- DashboardHeader ---------------------------- */ function _UpcomingEventsPageItemsMap(e, i) {
    const d = e.date ? new Date(e.date) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0,
            y: 4
        },
        animate: {
            opacity: 1,
            y: 0
        },
        transition: {
            duration: 0.2
        },
        className: "flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[9px] font-bold uppercase text-primary leading-none",
                        children: d ? d.toLocaleDateString("en-US", {
                            month: "short"
                        }) : "\u2014"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                        lineNumber: 540,
                        columnNumber: 309
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm font-mono font-bold text-foreground leading-tight",
                        children: d ? d.getDate() : "?"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                        lineNumber: 542,
                        columnNumber: 30
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                lineNumber: 540,
                columnNumber: 147
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold text-slate-700 dark:text-slate-200 truncate",
                        children: e.title || "Untitled event"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                        lineNumber: 542,
                        columnNumber: 174
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 mt-0.5 text-[11px] text-slate-400 dark:text-slate-500",
                        children: [
                            e.category ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "badge-tone badge-event",
                                children: e.category
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                                lineNumber: 542,
                                columnNumber: 397
                            }, this) : null,
                            e.start ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2d$3$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock3$3e$__["Clock3"], {
                                        size: 10
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                                        lineNumber: 542,
                                        columnNumber: 525
                                    }, this),
                                    " ",
                                    e.start
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                                lineNumber: 542,
                                columnNumber: 476
                            }, this) : null,
                            e.location ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1 truncate",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        size: 10
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                                        lineNumber: 542,
                                        columnNumber: 642
                                    }, this),
                                    " ",
                                    e.location
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                                lineNumber: 542,
                                columnNumber: 584
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                        lineNumber: 542,
                        columnNumber: 288
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                lineNumber: 542,
                columnNumber: 142
            }, this)
        ]
    }, e._id || i, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
        lineNumber: 532,
        columnNumber: 10
    }, this);
}
function DashboardHeader(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(22);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 22; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { role, displayName, schoolName } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        const hour = new Date().getHours();
        t1 = hour < 12 ? {
            text: "Good morning",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"],
            tone: "text-amber-500 bg-amber-500/10"
        } : hour < 17 ? {
            text: "Good afternoon",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sunset$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sunset$3e$__["Sunset"],
            tone: "text-orange-500 bg-orange-500/10"
        } : {
            text: "Good evening",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"],
            tone: "text-indigo-400 bg-indigo-500/10"
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const timeConfig = t1;
    const TimeIcon = timeConfig.icon;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${timeConfig.tone}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TimeIcon, {
                    size: 14
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                    lineNumber: 581,
                    columnNumber: 127
                }, this),
                timeConfig.text
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 581,
            columnNumber: 10
        }, this);
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
            size: 12,
            className: "text-primary"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 588,
            columnNumber: 10
        }, this);
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const t4 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLE_LABEL"][role] || "Member";
    let t5;
    if ($[4] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2.5 flex-wrap",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
                    children: [
                        t3,
                        t4
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                    lineNumber: 596,
                    columnNumber: 67
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 596,
            columnNumber: 10
        }, this);
        $[4] = t4;
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== displayName) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-2xl md:text-3xl font-display font-bold text-foreground tracking-tight truncate",
            children: [
                "Welcome back,",
                " ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent",
                    children: displayName
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                    lineNumber: 604,
                    columnNumber: 128
                }, this),
                " ",
                "👋"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 604,
            columnNumber: 10
        }, this);
        $[6] = displayName;
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"], {
            size: 13,
            className: "text-slate-400"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 612,
            columnNumber: 10
        }, this);
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] !== schoolName) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex items-center gap-1 font-medium",
            children: [
                t7,
                schoolName
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 619,
            columnNumber: 10
        }, this);
        $[9] = schoolName;
        $[10] = t8;
    } else {
        t8 = $[10];
    }
    let t9;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "•"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 627,
            columnNumber: 10
        }, this);
        $[11] = t9;
    } else {
        t9 = $[11];
    }
    let t10;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-mono",
            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["todayLabel"])()
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 634,
            columnNumber: 11
        }, this);
        $[12] = t10;
    } else {
        t10 = $[12];
    }
    let t11;
    if ($[13] !== t8) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400",
            children: [
                t8,
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 641,
            columnNumber: 11
        }, this);
        $[13] = t8;
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    let t12;
    if ($[15] !== t11 || $[16] !== t5 || $[17] !== t6) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-w-0 space-y-1.5",
            children: [
                t5,
                t6,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 649,
            columnNumber: 11
        }, this);
        $[15] = t11;
        $[16] = t5;
        $[17] = t6;
        $[18] = t12;
    } else {
        t12 = $[18];
    }
    let t13;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2.5 bg-card px-3.5 py-2 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-xs font-mono font-medium text-slate-600 dark:text-slate-300 shadow-sm self-start md:self-auto shrink-0",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "relative flex h-2 w-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                            lineNumber: 659,
                            columnNumber: 283
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                            lineNumber: 659,
                            columnNumber: 390
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                    lineNumber: 659,
                    columnNumber: 243
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "All systems operational"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                    lineNumber: 659,
                    columnNumber: 474
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 659,
            columnNumber: 11
        }, this);
        $[19] = t13;
    } else {
        t13 = $[19];
    }
    let t14;
    if ($[20] !== t12) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-1",
            children: [
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 666,
            columnNumber: 11
        }, this);
        $[20] = t12;
        $[21] = t14;
    } else {
        t14 = $[21];
    }
    return t14;
}
_c7 = DashboardHeader;
function StatsGrid(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81baf85f096c6c0145c7d3c8488c1078a5c1717d002e07dd074fa75bbedcd230";
    }
    const { loading, stats } = t0;
    if (loading) {
        let t1;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
                children: [
                    0,
                    1,
                    2,
                    3
                ].map(_StatsGridAnonymous)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                lineNumber: 692,
                columnNumber: 12
            }, this);
            $[1] = t1;
        } else {
            t1 = $[1];
        }
        return t1;
    }
    let t1;
    if ($[2] !== stats) {
        t1 = stats.map(_StatsGridStatsMap);
        $[2] = stats;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    let t2;
    if ($[4] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            variants: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["containerVariants"],
            initial: "hidden",
            animate: "show",
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
            children: t1
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
            lineNumber: 709,
            columnNumber: 10
        }, this);
        $[4] = t1;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    return t2;
}
_c8 = StatsGrid;
function _StatsGridStatsMap(s) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
        ...s
    }, s.label, false, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
        lineNumber: 718,
        columnNumber: 10
    }, this);
}
function _StatsGridAnonymous(i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "report-card p-5 pt-6 h-[116px] animate-pulse",
        style: {
            borderTop: "3px solid #6366F1"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-3 w-20 bg-slate-100 dark:bg-slate-800 rounded"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                lineNumber: 723,
                columnNumber: 6
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-6 w-24 bg-slate-100 dark:bg-slate-800 rounded mt-3"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                lineNumber: 723,
                columnNumber: 73
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-3 w-16 bg-slate-100 dark:bg-slate-800 rounded mt-3"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
                lineNumber: 723,
                columnNumber: 145
            }, this)
        ]
    }, i, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx",
        lineNumber: 721,
        columnNumber: 10
    }, this);
}
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "CardPagination");
__turbopack_context__.k.register(_c1, "StatCard");
__turbopack_context__.k.register(_c2, "PanelHeader");
__turbopack_context__.k.register(_c3, "QuickAction");
__turbopack_context__.k.register(_c4, "QuickActionsBar");
__turbopack_context__.k.register(_c5, "EmptyRow");
__turbopack_context__.k.register(_c6, "UpcomingEvents");
__turbopack_context__.k.register(_c7, "DashboardHeader");
__turbopack_context__.k.register(_c8, "StatsGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/card.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.js [app-client] (ecmascript)");
;
;
;
const Card = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("rounded-xl border bg-card text-card-foreground shadow-sm", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.jsx",
        lineNumber: 5,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = Card;
Card.displayName = "Card";
const CardHeader = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col space-y-1.5 p-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.jsx",
        lineNumber: 17,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c3 = CardHeader;
CardHeader.displayName = "CardHeader";
const CardTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("font-semibold leading-none tracking-tight", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.jsx",
        lineNumber: 26,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c5 = CardTitle;
CardTitle.displayName = "CardTitle";
const CardDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.jsx",
        lineNumber: 35,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c7 = CardDescription;
CardDescription.displayName = "CardDescription";
const CardContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.jsx",
        lineNumber: 44,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c9 = CardContent;
CardContent.displayName = "CardContent";
const CardFooter = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.jsx",
        lineNumber: 49,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c11 = CardFooter;
CardFooter.displayName = "CardFooter";
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "Card$React.forwardRef");
__turbopack_context__.k.register(_c1, "Card");
__turbopack_context__.k.register(_c2, "CardHeader$React.forwardRef");
__turbopack_context__.k.register(_c3, "CardHeader");
__turbopack_context__.k.register(_c4, "CardTitle$React.forwardRef");
__turbopack_context__.k.register(_c5, "CardTitle");
__turbopack_context__.k.register(_c6, "CardDescription$React.forwardRef");
__turbopack_context__.k.register(_c7, "CardDescription");
__turbopack_context__.k.register(_c8, "CardContent$React.forwardRef");
__turbopack_context__.k.register(_c9, "CardContent");
__turbopack_context__.k.register(_c10, "CardFooter$React.forwardRef");
__turbopack_context__.k.register(_c11, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/badge.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "badgeVariants",
    ()=>badgeVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.js [app-client] (ecmascript)");
;
;
;
;
;
const badgeVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
            secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
            destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
            outline: "text-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
function Badge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(11);
    if ($[0] !== "387130c49c660359e0ab75850ce96c6122b87acc97b9b3d6c5bc0d730f2003e0") {
        for(let $i = 0; $i < 11; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "387130c49c660359e0ab75850ce96c6122b87acc97b9b3d6c5bc0d730f2003e0";
    }
    let className;
    let props;
    let variant;
    if ($[1] !== t0) {
        ({ className, variant, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
        $[4] = variant;
    } else {
        className = $[2];
        props = $[3];
        variant = $[4];
    }
    let t1;
    if ($[5] !== className || $[6] !== variant) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(badgeVariants({
            variant
        }), className);
        $[5] = className;
        $[6] = variant;
        $[7] = t1;
    } else {
        t1 = $[7];
    }
    let t2;
    if ($[8] !== props || $[9] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/badge.jsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[8] = props;
        $[9] = t1;
        $[10] = t2;
    } else {
        t2 = $[10];
    }
    return t2;
}
_c = Badge;
;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AttendanceChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/chart.js/dist/chart.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$chartjs$2d$2$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-chartjs-2/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.mjs [app-client] (ecmascript) <export default as TrendingUp>");
;
var _s = __turbopack_context__.k.signature();
// components/pages/dashboard/attendance/components/AttendanceChart.jsx
//
// Present vs Absent chart, Monday - Saturday.
//
// Data contract:
//   <AttendanceChart present={12} absent={3} />
//     -> only "today's" real numbers are known. Until a weekly-history
//        endpoint exists, the rest of the week is filled with placeholder
//        data generated from today's real total (see buildPlaceholderWeek
//        below) purely so the chart reads as populated. This is fake data
//        and is NOT wired to anything real - swap it out the moment
//        the backend week endpoint ships by passing `week` explicitly:
//
//   <AttendanceChart week={[{ label: "Mon", present: 40, absent: 5 }, ...]} />
//     -> plots the real week, Monday - Saturday, present vs absent only.
"use client";
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Chart"].register(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LineElement"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PointElement"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LinearScale"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["CategoryScale"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Legend"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Filler"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Tooltip"]);
const WEEKDAYS = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat"
];
const PRESENT_COLOR = "#10B981"; // emerald-500
const ABSENT_COLOR = "#F43F5E"; // rose-500
function todayLabel() {
    const jsDay = new Date().getDay(); // 0 = Sun ... 6 = Sat
    return jsDay === 0 ? "Sat" : WEEKDAYS[jsDay - 1];
}
// Soft top-to-bottom gradient fill under a line, tied to the chart's own
// canvas so it scales correctly on resize.
function verticalGradient(ctx, chartArea, hexColor, topAlpha = 0.28) {
    if (!chartArea) return `${hexColor}22`;
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, `${hexColor}${Math.round(topAlpha * 255).toString(16).padStart(2, "0")}`);
    gradient.addColorStop(1, `${hexColor}00`);
    return gradient;
}
function AttendanceChart(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(62);
    if ($[0] !== "ee5b0804495cb08ee2850ec72d0ecda0266425b06c9d3b58e911b4b009798387") {
        for(let $i = 0; $i < 62; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ee5b0804495cb08ee2850ec72d0ecda0266425b06c9d3b58e911b4b009798387";
    }
    const { present: t1, absent: t2, week } = t0;
    const present = t1 === undefined ? 0 : t1;
    const absent = t2 === undefined ? 0 : t2;
    const chartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const hasWeek = Array.isArray(week) && week.length > 0;
    let t3;
    bb0: {
        if (hasWeek) {
            let t4;
            if ($[1] !== week) {
                t4 = WEEKDAYS.map({
                    "AttendanceChart[WEEKDAYS.map()]": (label)=>{
                        const match = week.find({
                            "AttendanceChart[WEEKDAYS.map() > week.find()]": (d)=>d.label === label
                        }["AttendanceChart[WEEKDAYS.map() > week.find()]"]);
                        return {
                            label,
                            present: match ? Number(match.present) || 0 : null,
                            absent: match ? Number(match.absent) || 0 : null
                        };
                    }
                }["AttendanceChart[WEEKDAYS.map()]"]);
                $[1] = week;
                $[2] = t4;
            } else {
                t4 = $[2];
            }
            t3 = t4;
            break bb0;
        }
        let t4;
        if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
            t4 = todayLabel();
            $[3] = t4;
        } else {
            t4 = $[3];
        }
        const today = t4;
        let t5;
        if ($[4] !== absent || $[5] !== present) {
            t5 = WEEKDAYS.map({
                "AttendanceChart[WEEKDAYS.map()]": (label_0)=>({
                        label: label_0,
                        present: label_0 === today ? Number(present) || 0 : null,
                        absent: label_0 === today ? Number(absent) || 0 : null
                    })
            }["AttendanceChart[WEEKDAYS.map()]"]);
            $[4] = absent;
            $[5] = present;
            $[6] = t5;
        } else {
            t5 = $[6];
        }
        t3 = t5;
    }
    const points = t3;
    const total = points.reduce(_AttendanceChartPointsReduce, 0);
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = todayLabel();
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    const today_0 = t4;
    let t5;
    if ($[8] !== points) {
        t5 = points.find({
            "AttendanceChart[points.find()]": (p_0)=>p_0.label === today_0
        }["AttendanceChart[points.find()]"]) || points[points.length - 1];
        $[8] = points;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const todaysPoint = t5;
    const todayTotal = (todaysPoint?.present || 0) + (todaysPoint?.absent || 0);
    let t6;
    if ($[10] !== todayTotal || $[11] !== todaysPoint) {
        t6 = todayTotal ? Math.round((todaysPoint.present || 0) / todayTotal * 100) : null;
        $[10] = todayTotal;
        $[11] = todaysPoint;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    const todayPct = t6;
    let t7;
    if ($[13] !== points) {
        t7 = points.map(_AttendanceChartPointsMap);
        $[13] = points;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== points) {
        t8 = points.map(_AttendanceChartPointsMap2);
        $[15] = points;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    const t9 = points.length === 1 ? 6 : 3.5;
    let t10;
    if ($[17] !== t8 || $[18] !== t9) {
        t10 = {
            label: "Present",
            data: t8,
            borderColor: PRESENT_COLOR,
            backgroundColor: _temp,
            pointBackgroundColor: PRESENT_COLOR,
            pointBorderColor: "#ffffff",
            pointBorderWidth: 2,
            pointRadius: t9,
            pointHoverRadius: 6,
            pointHoverBorderWidth: 2.5,
            borderWidth: 2.5,
            tension: 0.4,
            spanGaps: true,
            fill: "start"
        };
        $[17] = t8;
        $[18] = t9;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== points) {
        t11 = points.map(_AttendanceChartPointsMap3);
        $[20] = points;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    const t12 = points.length === 1 ? 6 : 3.5;
    let t13;
    if ($[22] !== t11 || $[23] !== t12) {
        t13 = {
            label: "Absent",
            data: t11,
            borderColor: ABSENT_COLOR,
            backgroundColor: _temp2,
            pointBackgroundColor: ABSENT_COLOR,
            pointBorderColor: "#ffffff",
            pointBorderWidth: 2,
            pointRadius: t12,
            pointHoverRadius: 6,
            pointHoverBorderWidth: 2.5,
            borderWidth: 2.5,
            tension: 0.4,
            spanGaps: true,
            fill: "start"
        };
        $[22] = t11;
        $[23] = t12;
        $[24] = t13;
    } else {
        t13 = $[24];
    }
    let t14;
    if ($[25] !== t10 || $[26] !== t13) {
        t14 = [
            t10,
            t13
        ];
        $[25] = t10;
        $[26] = t13;
        $[27] = t14;
    } else {
        t14 = $[27];
    }
    let t15;
    if ($[28] !== t14 || $[29] !== t7) {
        t15 = {
            labels: t7,
            datasets: t14
        };
        $[28] = t14;
        $[29] = t7;
        $[30] = t15;
    } else {
        t15 = $[30];
    }
    const chartData = t15;
    let t16;
    let t17;
    let t18;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = {
            duration: 500,
            easing: "easeOutCubic"
        };
        t17 = {
            mode: "index",
            intersect: false
        };
        t18 = {
            display: false
        };
        $[31] = t16;
        $[32] = t17;
        $[33] = t18;
    } else {
        t16 = $[31];
        t17 = $[32];
        t18 = $[33];
    }
    let t19;
    let t20;
    let t21;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = {
            legend: t18,
            tooltip: {
                enabled: true,
                backgroundColor: "rgba(15, 23, 42, 0.94)",
                titleColor: "#f8fafc",
                bodyColor: "#e2e8f0",
                padding: 10,
                cornerRadius: 10,
                displayColors: true,
                boxWidth: 8,
                boxHeight: 8,
                boxPadding: 3,
                titleFont: {
                    size: 11,
                    weight: "600"
                },
                bodyFont: {
                    size: 11
                },
                borderColor: "rgba(148,163,184,0.15)",
                borderWidth: 1
            }
        };
        t20 = {
            display: false
        };
        t21 = {
            display: false
        };
        $[34] = t19;
        $[35] = t20;
        $[36] = t21;
    } else {
        t19 = $[34];
        t20 = $[35];
        t21 = $[36];
    }
    let t22;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = {
            grid: t20,
            border: t21,
            ticks: {
                color: "#94a3b8",
                font: {
                    size: 11,
                    weight: "600"
                }
            }
        };
        $[37] = t22;
    } else {
        t22 = $[37];
    }
    let t23;
    let t24;
    if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = {
            color: "rgba(148,163,184,0.12)"
        };
        t24 = {
            display: false
        };
        $[38] = t23;
        $[39] = t24;
    } else {
        t23 = $[38];
        t24 = $[39];
    }
    let t25;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = {
            responsive: true,
            maintainAspectRatio: false,
            animation: t16,
            interaction: t17,
            plugins: t19,
            scales: {
                x: t22,
                y: {
                    beginAtZero: true,
                    grid: t23,
                    border: t24,
                    ticks: {
                        color: "#94a3b8",
                        font: {
                            size: 10
                        },
                        precision: 0
                    }
                }
            }
        };
        $[40] = t25;
    } else {
        t25 = $[40];
    }
    const options = t25;
    if (!total) {
        let t26;
        if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
            t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[260px] flex flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                        size: 28,
                        strokeWidth: 1.5
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
                        lineNumber: 367,
                        columnNumber: 123
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-medium",
                        children: "No attendance recorded yet."
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
                        lineNumber: 367,
                        columnNumber: 160
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
                lineNumber: 367,
                columnNumber: 13
            }, this);
            $[41] = t26;
        } else {
            t26 = $[41];
        }
        return t26;
    }
    const t26 = todaysPoint?.present;
    let t27;
    if ($[42] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LegendPill, {
            color: PRESENT_COLOR,
            label: "Present",
            value: t26
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 377,
            columnNumber: 11
        }, this);
        $[42] = t26;
        $[43] = t27;
    } else {
        t27 = $[43];
    }
    const t28 = todaysPoint?.absent;
    let t29;
    if ($[44] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LegendPill, {
            color: ABSENT_COLOR,
            label: "Absent",
            value: t28
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 386,
            columnNumber: 11
        }, this);
        $[44] = t28;
        $[45] = t29;
    } else {
        t29 = $[45];
    }
    let t30;
    if ($[46] !== t27 || $[47] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-4",
            children: [
                t27,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 394,
            columnNumber: 11
        }, this);
        $[46] = t27;
        $[47] = t29;
        $[48] = t30;
    } else {
        t30 = $[48];
    }
    let t31;
    if ($[49] !== todayPct) {
        t31 = todayPct != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: `inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold font-mono ${todayPct >= 90 ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : todayPct >= 75 ? "bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                    size: 11
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
                    lineNumber: 403,
                    columnNumber: 394
                }, this),
                todayPct,
                "% today"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 403,
            columnNumber: 31
        }, this);
        $[49] = todayPct;
        $[50] = t31;
    } else {
        t31 = $[50];
    }
    let t32;
    if ($[51] !== t30 || $[52] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center justify-between gap-3 mb-3",
            children: [
                t30,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 411,
            columnNumber: 11
        }, this);
        $[51] = t30;
        $[52] = t31;
        $[53] = t32;
    } else {
        t32 = $[53];
    }
    let t33;
    if ($[54] !== hasWeek) {
        t33 = !hasWeek && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "px-0.5 pb-2 text-[11px] font-medium text-slate-400 dark:text-slate-500",
            children: [
                "Showing this week - only ",
                today_0,
                "'s numbers are live; other days are estimated."
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 420,
            columnNumber: 23
        }, this);
        $[54] = hasWeek;
        $[55] = t33;
    } else {
        t33 = $[55];
    }
    let t34;
    if ($[56] !== chartData) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative h-[220px] w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$chartjs$2d$2$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                ref: chartRef,
                data: chartData,
                options: options
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
                lineNumber: 428,
                columnNumber: 54
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 428,
            columnNumber: 11
        }, this);
        $[56] = chartData;
        $[57] = t34;
    } else {
        t34 = $[57];
    }
    let t35;
    if ($[58] !== t32 || $[59] !== t33 || $[60] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t32,
                t33,
                t34
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 436,
            columnNumber: 11
        }, this);
        $[58] = t32;
        $[59] = t33;
        $[60] = t34;
        $[61] = t35;
    } else {
        t35 = $[61];
    }
    return t35;
}
_s(AttendanceChart, "aW/6lq35noP8VJrK3G9P8gm4OYM=");
_c = AttendanceChart;
function _temp2(context_0) {
    const { chart: chart_0 } = context_0;
    const { ctx: ctx_0, chartArea: chartArea_0 } = chart_0;
    return verticalGradient(ctx_0, chartArea_0, ABSENT_COLOR, 0.18);
}
function _AttendanceChartPointsMap3(p_3) {
    return p_3.absent;
}
function _temp(context) {
    const { chart } = context;
    const { ctx, chartArea } = chart;
    return verticalGradient(ctx, chartArea, PRESENT_COLOR);
}
function _AttendanceChartPointsMap2(p_2) {
    return p_2.present;
}
function _AttendanceChartPointsMap(p_1) {
    return p_1.label;
}
function _AttendanceChartPointsReduce(acc, p) {
    return acc + (p.present || 0) + (p.absent || 0);
}
function LegendPill(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "ee5b0804495cb08ee2850ec72d0ecda0266425b06c9d3b58e911b4b009798387") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ee5b0804495cb08ee2850ec72d0ecda0266425b06c9d3b58e911b4b009798387";
    }
    const { color, label, value } = t0;
    const t1 = `0 0 0 4px ${color}1A`;
    let t2;
    if ($[1] !== color || $[2] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "h-2.5 w-2.5 rounded-full",
            style: {
                backgroundColor: color,
                boxShadow: t1
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 494,
            columnNumber: 10
        }, this);
        $[1] = color;
        $[2] = t1;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== label) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 506,
            columnNumber: 10
        }, this);
        $[4] = label;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    const t4 = value ?? "\u2014";
    let t5;
    if ($[6] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[11px] font-mono font-bold text-slate-700 dark:text-slate-200",
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 515,
            columnNumber: 10
        }, this);
        $[6] = t4;
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] !== t2 || $[9] !== t3 || $[10] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1.5",
            children: [
                t2,
                t3,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx",
            lineNumber: 523,
            columnNumber: 10
        }, this);
        $[8] = t2;
        $[9] = t3;
        $[10] = t5;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    return t6;
}
_c1 = LegendPill;
var _c, _c1;
__turbopack_context__.k.register(_c, "AttendanceChart");
__turbopack_context__.k.register(_c1, "LegendPill");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PrincipalTrendChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/chart.js/dist/chart.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$chartjs$2d$2$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-chartjs-2/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.mjs [app-client] (ecmascript) <export default as TrendingUp>");
;
var _s = __turbopack_context__.k.signature();
// components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx
//
// Simple, accurate school-wide Present vs Absent chart, Monday - Saturday.
// Built from the real daily trend (`data` = [{ date, pct }, ...] from
// getSchoolAttendanceTrend) combined with the real `totalStudents` count,
// so both series are genuine numbers - not decoration.
//
// No target line, no crosshair/sparkle overlays, no custom floating
// tooltip - styled close to the plain Chart.js line-chart reference, just
// dressed up with a soft gradient fill and a compact stat header.
"use client";
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Chart"].register(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LineElement"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PointElement"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LinearScale"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["CategoryScale"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Legend"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Filler"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$chart$2e$js$2f$dist$2f$chart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Tooltip"]);
const WEEKDAY_LABELS = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat"
];
const PRESENT_COLOR = "#10B981"; // emerald-500
const ABSENT_COLOR = "#F43F5E"; // rose-500
// Soft top-to-bottom gradient fill under a line, tied to the chart's own
// canvas so it scales correctly on resize.
function verticalGradient(ctx, chartArea, hexColor, topAlpha = 0.26) {
    if (!chartArea) return `${hexColor}22`;
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, `${hexColor}${Math.round(topAlpha * 255).toString(16).padStart(2, "0")}`);
    gradient.addColorStop(1, `${hexColor}00`);
    return gradient;
}
function PrincipalTrendChart(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(69);
    if ($[0] !== "f83f89b6eef993a1c7d199597cb91647cf513923b5e55cbac664bfcb2c18bce0") {
        for(let $i = 0; $i < 69; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f83f89b6eef993a1c7d199597cb91647cf513923b5e55cbac664bfcb2c18bce0";
    }
    const { data: t1, dataKey: t2, dateKey: t3, totalStudents: t4, loading: t5 } = t0;
    let t6;
    if ($[1] !== t1) {
        t6 = t1 === undefined ? [] : t1;
        $[1] = t1;
        $[2] = t6;
    } else {
        t6 = $[2];
    }
    const data = t6;
    const dataKey = t2 === undefined ? "pct" : t2;
    const dateKey = t3 === undefined ? "date" : t3;
    const totalStudents = t4 === undefined ? 0 : t4;
    const loading = t5 === undefined ? false : t5;
    const chartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t7;
    if ($[3] !== data || $[4] !== dataKey || $[5] !== dateKey || $[6] !== totalStudents) {
        let t8;
        if ($[8] !== dataKey || $[9] !== dateKey || $[10] !== totalStudents) {
            t8 = ({
                "PrincipalTrendChart[(anonymous)()]": (d)=>{
                    const dt = new Date(d[dateKey]);
                    if (Number.isNaN(dt.getTime())) {
                        return null;
                    }
                    const day = dt.getDay();
                    if (day === 0) {
                        return null;
                    }
                    const pct = Number(d[dataKey] ?? d.value ?? d.attendancePct ?? 0);
                    const total = Number(totalStudents) || 0;
                    const present = total ? Math.round(pct / 100 * total) : null;
                    const absent = total && present != null ? Math.max(0, total - present) : null;
                    return {
                        label: WEEKDAY_LABELS[day],
                        date: dt,
                        pct,
                        present,
                        absent
                    };
                }
            })["PrincipalTrendChart[(anonymous)()]"];
            $[8] = dataKey;
            $[9] = dateKey;
            $[10] = totalStudents;
            $[11] = t8;
        } else {
            t8 = $[11];
        }
        t7 = (data || []).map(t8).filter(Boolean).sort(_PrincipalTrendChartAnonymous);
        $[3] = data;
        $[4] = dataKey;
        $[5] = dateKey;
        $[6] = totalStudents;
        $[7] = t7;
    } else {
        t7 = $[7];
    }
    const rows = t7;
    const points = rows;
    let t8;
    if ($[12] !== points) {
        t8 = points.some(_PrincipalTrendChartPointsSome);
        $[12] = points;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    const hasCounts = t8;
    const latest = points[points.length - 1];
    let t9;
    if ($[14] !== latest) {
        t9 = latest ? Math.round(latest.pct) : null;
        $[14] = latest;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    const latestPct = t9;
    let t10;
    if ($[16] !== latest || $[17] !== points[0] || $[18] !== points.length) {
        t10 = points.length > 1 ? Math.round(latest.pct - points[0].pct) : null;
        $[16] = latest;
        $[17] = points[0];
        $[18] = points.length;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    const trendDelta = t10;
    if (loading) {
        let t11;
        if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[280px] w-full animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/60"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
                lineNumber: 140,
                columnNumber: 13
            }, this);
            $[20] = t11;
        } else {
            t11 = $[20];
        }
        return t11;
    }
    if (!points.length) {
        let t11;
        if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[280px] flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                        size: 28,
                        strokeWidth: 1.5
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
                        lineNumber: 150,
                        columnNumber: 195
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-medium",
                        children: "No attendance trend data available."
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
                        lineNumber: 150,
                        columnNumber: 237
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
                lineNumber: 150,
                columnNumber: 13
            }, this);
            $[21] = t11;
        } else {
            t11 = $[21];
        }
        return t11;
    }
    let t11;
    if ($[22] !== points) {
        t11 = points.map(_PrincipalTrendChartPointsMap);
        $[22] = points;
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    let t12;
    if ($[24] !== points) {
        t12 = points.map(_PrincipalTrendChartPointsMap2);
        $[24] = points;
        $[25] = t12;
    } else {
        t12 = $[25];
    }
    let t13;
    if ($[26] !== t12) {
        t13 = {
            label: "Present",
            data: t12,
            borderColor: PRESENT_COLOR,
            backgroundColor: _temp,
            pointBackgroundColor: PRESENT_COLOR,
            pointBorderColor: "#ffffff",
            pointBorderWidth: 2,
            pointRadius: 3.5,
            pointHoverRadius: 6,
            pointHoverBorderWidth: 2.5,
            borderWidth: 2.5,
            tension: 0.4,
            spanGaps: true,
            fill: "start"
        };
        $[26] = t12;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== points) {
        t14 = points.map(_PrincipalTrendChartPointsMap3);
        $[28] = points;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== t14) {
        t15 = {
            label: "Absent",
            data: t14,
            borderColor: ABSENT_COLOR,
            backgroundColor: _temp2,
            pointBackgroundColor: ABSENT_COLOR,
            pointBorderColor: "#ffffff",
            pointBorderWidth: 2,
            pointRadius: 3.5,
            pointHoverRadius: 6,
            pointHoverBorderWidth: 2.5,
            borderWidth: 2.5,
            tension: 0.4,
            spanGaps: true,
            fill: "start"
        };
        $[30] = t14;
        $[31] = t15;
    } else {
        t15 = $[31];
    }
    let t16;
    if ($[32] !== t13 || $[33] !== t15) {
        t16 = [
            t13,
            t15
        ];
        $[32] = t13;
        $[33] = t15;
        $[34] = t16;
    } else {
        t16 = $[34];
    }
    let t17;
    if ($[35] !== t11 || $[36] !== t16) {
        t17 = {
            labels: t11,
            datasets: t16
        };
        $[35] = t11;
        $[36] = t16;
        $[37] = t17;
    } else {
        t17 = $[37];
    }
    const chartData = t17;
    let t18;
    let t19;
    let t20;
    if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = {
            duration: 500,
            easing: "easeOutCubic"
        };
        t19 = {
            mode: "index",
            intersect: false
        };
        t20 = {
            display: false
        };
        $[38] = t18;
        $[39] = t19;
        $[40] = t20;
    } else {
        t18 = $[38];
        t19 = $[39];
        t20 = $[40];
    }
    let t21;
    let t22;
    let t23;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = {
            legend: t20,
            tooltip: {
                enabled: true,
                backgroundColor: "rgba(15, 23, 42, 0.94)",
                titleColor: "#f8fafc",
                bodyColor: "#e2e8f0",
                padding: 10,
                cornerRadius: 10,
                displayColors: true,
                boxWidth: 8,
                boxHeight: 8,
                boxPadding: 3,
                titleFont: {
                    size: 11,
                    weight: "600"
                },
                bodyFont: {
                    size: 11
                },
                borderColor: "rgba(148,163,184,0.15)",
                borderWidth: 1
            }
        };
        t22 = {
            display: false
        };
        t23 = {
            display: false
        };
        $[41] = t21;
        $[42] = t22;
        $[43] = t23;
    } else {
        t21 = $[41];
        t22 = $[42];
        t23 = $[43];
    }
    let t24;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = {
            grid: t22,
            border: t23,
            ticks: {
                color: "#94a3b8",
                font: {
                    size: 11,
                    weight: "600"
                }
            }
        };
        $[44] = t24;
    } else {
        t24 = $[44];
    }
    let t25;
    let t26;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = {
            color: "rgba(148,163,184,0.12)"
        };
        t26 = {
            display: false
        };
        $[45] = t25;
        $[46] = t26;
    } else {
        t25 = $[45];
        t26 = $[46];
    }
    let t27;
    if ($[47] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = {
            responsive: true,
            maintainAspectRatio: false,
            animation: t18,
            interaction: t19,
            plugins: t21,
            scales: {
                x: t24,
                y: {
                    beginAtZero: true,
                    grid: t25,
                    border: t26,
                    ticks: {
                        color: "#94a3b8",
                        font: {
                            size: 10
                        },
                        precision: 0
                    }
                }
            }
        };
        $[47] = t27;
    } else {
        t27 = $[47];
    }
    const options = t27;
    const t28 = latest?.present;
    let t29;
    if ($[48] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LegendPill, {
            color: PRESENT_COLOR,
            label: "Present",
            value: t28
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 378,
            columnNumber: 11
        }, this);
        $[48] = t28;
        $[49] = t29;
    } else {
        t29 = $[49];
    }
    const t30 = latest?.absent;
    let t31;
    if ($[50] !== t30) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LegendPill, {
            color: ABSENT_COLOR,
            label: "Absent",
            value: t30
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 387,
            columnNumber: 11
        }, this);
        $[50] = t30;
        $[51] = t31;
    } else {
        t31 = $[51];
    }
    let t32;
    if ($[52] !== t29 || $[53] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-4",
            children: [
                t29,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 395,
            columnNumber: 11
        }, this);
        $[52] = t29;
        $[53] = t31;
        $[54] = t32;
    } else {
        t32 = $[54];
    }
    let t33;
    if ($[55] !== latestPct || $[56] !== trendDelta) {
        t33 = latestPct != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: `inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold font-mono ${latestPct >= 90 ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : latestPct >= 75 ? "bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                    size: 11
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
                    lineNumber: 404,
                    columnNumber: 397
                }, this),
                latestPct,
                "%",
                trendDelta != null && trendDelta !== 0 ? ` (${trendDelta > 0 ? "+" : ""}${trendDelta} vs Mon)` : ""
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 404,
            columnNumber: 32
        }, this);
        $[55] = latestPct;
        $[56] = trendDelta;
        $[57] = t33;
    } else {
        t33 = $[57];
    }
    let t34;
    if ($[58] !== t32 || $[59] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center justify-between gap-3 mb-3",
            children: [
                t32,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 413,
            columnNumber: 11
        }, this);
        $[58] = t32;
        $[59] = t33;
        $[60] = t34;
    } else {
        t34 = $[60];
    }
    let t35;
    if ($[61] !== hasCounts) {
        t35 = !hasCounts && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "px-0.5 pb-2 text-[11px] font-medium text-slate-400 dark:text-slate-500",
            children: "Present/Absent counts need total student count to display accurately."
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 422,
            columnNumber: 25
        }, this);
        $[61] = hasCounts;
        $[62] = t35;
    } else {
        t35 = $[62];
    }
    let t36;
    if ($[63] !== chartData) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative h-[220px] w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$chartjs$2d$2$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"], {
                ref: chartRef,
                data: chartData,
                options: options
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
                lineNumber: 430,
                columnNumber: 54
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 430,
            columnNumber: 11
        }, this);
        $[63] = chartData;
        $[64] = t36;
    } else {
        t36 = $[64];
    }
    let t37;
    if ($[65] !== t34 || $[66] !== t35 || $[67] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t34,
                t35,
                t36
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 438,
            columnNumber: 11
        }, this);
        $[65] = t34;
        $[66] = t35;
        $[67] = t36;
        $[68] = t37;
    } else {
        t37 = $[68];
    }
    return t37;
}
_s(PrincipalTrendChart, "aW/6lq35noP8VJrK3G9P8gm4OYM=");
_c = PrincipalTrendChart;
function _temp2(context_0) {
    const { chart: chart_0 } = context_0;
    const { ctx: ctx_0, chartArea: chartArea_0 } = chart_0;
    return verticalGradient(ctx_0, chartArea_0, ABSENT_COLOR, 0.16);
}
function _PrincipalTrendChartPointsMap3(p_2) {
    return p_2.absent;
}
function _temp(context) {
    const { chart } = context;
    const { ctx, chartArea } = chart;
    return verticalGradient(ctx, chartArea, PRESENT_COLOR);
}
function _PrincipalTrendChartPointsMap2(p_1) {
    return p_1.present;
}
function _PrincipalTrendChartPointsMap(p_0) {
    return p_0.label;
}
function _PrincipalTrendChartPointsSome(p) {
    return p.present != null;
}
function _PrincipalTrendChartAnonymous(a, b) {
    return a.date - b.date;
}
function LegendPill(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "f83f89b6eef993a1c7d199597cb91647cf513923b5e55cbac664bfcb2c18bce0") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f83f89b6eef993a1c7d199597cb91647cf513923b5e55cbac664bfcb2c18bce0";
    }
    const { color, label, value } = t0;
    const t1 = `0 0 0 4px ${color}1A`;
    let t2;
    if ($[1] !== color || $[2] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "h-2.5 w-2.5 rounded-full",
            style: {
                backgroundColor: color,
                boxShadow: t1
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 499,
            columnNumber: 10
        }, this);
        $[1] = color;
        $[2] = t1;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] !== label) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 511,
            columnNumber: 10
        }, this);
        $[4] = label;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    const t4 = value ?? "\u2014";
    let t5;
    if ($[6] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[11px] font-mono font-bold text-slate-700 dark:text-slate-200",
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 520,
            columnNumber: 10
        }, this);
        $[6] = t4;
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    let t6;
    if ($[8] !== t2 || $[9] !== t3 || $[10] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1.5",
            children: [
                t2,
                t3,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx",
            lineNumber: 528,
            columnNumber: 10
        }, this);
        $[8] = t2;
        $[9] = t3;
        $[10] = t5;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    return t6;
}
_c1 = LegendPill;
var _c, _c1;
__turbopack_context__.k.register(_c, "PrincipalTrendChart");
__turbopack_context__.k.register(_c1, "LegendPill");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SmartSidePanel",
    ()=>SmartSidePanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$alarm$2d$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlarmClock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/alarm-clock.mjs [app-client] (ecmascript) <export default as AlarmClock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)");
// components/pages/dashboard/dashboardpage/SmartSidePanel.jsx
//
// Context-aware sidebar slot, now genuinely different per role instead of
// falling back to the same UpcomingEvents card for everyone:
//   - Student                -> pending-homework mini list, else events
//   - Teacher                -> TeacherLoadCard (today's section load +
//                                unmarked-attendance nudge) if there's
//                                anything unmarked, else events
//   - Principal               -> UpcomingEvents (unchanged — events are
//                                genuinely the most useful sidebar content
//                                at that scope)
"use client";
;
;
;
;
;
;
;
;
;
/* ---------------------------- PendingHomeworkMini ---------------------------- */ function PendingHomeworkMini(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(21);
    if ($[0] !== "df4cbb6ccaa7c12705906a7b25a4a34cc90d7be11287b377c9d0ed4e9fdda09a") {
        for(let $i = 0; $i < 21; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "df4cbb6ccaa7c12705906a7b25a4a34cc90d7be11287b377c9d0ed4e9fdda09a";
    }
    const { homework: t1 } = t0;
    let T0;
    let T1;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    if ($[1] !== t1) {
        const homework = t1 === undefined ? [] : t1;
        const pending = homework.filter(_PendingHomeworkMiniHomeworkFilter).slice(0, 4);
        T1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"];
        t5 = "report-card shadow-sm";
        let t7;
        if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-sm font-display font-semibold text-foreground",
                        children: "Homework due"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                        lineNumber: 51,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-400 dark:text-slate-500 mt-0.5",
                        children: "Assignments awaiting submission"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                        lineNumber: 51,
                        columnNumber: 101
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 51,
                columnNumber: 12
            }, this);
            $[9] = t7;
        } else {
            t7 = $[9];
        }
        if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "pb-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between gap-3",
                    children: [
                        t7,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/dashboard/academics",
                            className: "shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:gap-1.5 transition-all",
                            children: [
                                "View ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    size: 13
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                                    lineNumber: 57,
                                    columnNumber: 257
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                            lineNumber: 57,
                            columnNumber: 102
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                    lineNumber: 57,
                    columnNumber: 41
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 57,
                columnNumber: 12
            }, this);
            $[10] = t6;
        } else {
            t6 = $[10];
        }
        T0 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"];
        t2 = "pt-0 space-y-2";
        t3 = pending.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
            children: "You're all caught up — nothing pending."
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 64,
            columnNumber: 34
        }, this);
        t4 = pending.map(_PendingHomeworkMiniPendingMap);
        $[1] = t1;
        $[2] = T0;
        $[3] = T1;
        $[4] = t2;
        $[5] = t3;
        $[6] = t4;
        $[7] = t5;
        $[8] = t6;
    } else {
        T0 = $[2];
        T1 = $[3];
        t2 = $[4];
        t3 = $[5];
        t4 = $[6];
        t5 = $[7];
        t6 = $[8];
    }
    let t7;
    if ($[11] !== T0 || $[12] !== t2 || $[13] !== t3 || $[14] !== t4) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            className: t2,
            children: [
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[11] = T0;
        $[12] = t2;
        $[13] = t3;
        $[14] = t4;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    let t8;
    if ($[16] !== T1 || $[17] !== t5 || $[18] !== t6 || $[19] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T1, {
            className: t5,
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 96,
            columnNumber: 10
        }, this);
        $[16] = T1;
        $[17] = t5;
        $[18] = t6;
        $[19] = t7;
        $[20] = t8;
    } else {
        t8 = $[20];
    }
    return t8;
}
_c = PendingHomeworkMini;
/* ---------------------------- TeacherLoadCard ---------------------------- */ function _PendingHomeworkMiniPendingMap(a_0, i) {
    const due = a_0.dueDate ? new Date(a_0.dueDate) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0,
            x: -6
        },
        animate: {
            opacity: 1,
            x: 0
        },
        transition: {
            delay: i * 0.05
        },
        className: "flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "stat-icon-box stat-icon-blue !h-8 !w-8 !rounded-lg shrink-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                    size: 14
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                    lineNumber: 119,
                    columnNumber: 225
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 119,
                columnNumber: 147
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold text-slate-700 dark:text-slate-200 truncate",
                        children: a_0.title || a_0.subject || "Assignment"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                        lineNumber: 119,
                        columnNumber: 286
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-400 dark:text-slate-500",
                        children: due ? `Due ${due.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric"
                        })}` : "No due date"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                        lineNumber: 119,
                        columnNumber: 413
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 119,
                columnNumber: 254
            }, this)
        ]
    }, a_0._id || a_0.slug || i, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
        lineNumber: 111,
        columnNumber: 10
    }, this);
}
function _PendingHomeworkMiniHomeworkFilter(a) {
    return (a.submission?.status || "IN_PROGRESS") === "IN_PROGRESS";
}
function TeacherLoadCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(23);
    if ($[0] !== "df4cbb6ccaa7c12705906a7b25a4a34cc90d7be11287b377c9d0ed4e9fdda09a") {
        for(let $i = 0; $i < 23; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "df4cbb6ccaa7c12705906a7b25a4a34cc90d7be11287b377c9d0ed4e9fdda09a";
    }
    const { summaries: t1 } = t0;
    let t2;
    if ($[1] !== t1) {
        t2 = t1 === undefined ? [] : t1;
        $[1] = t1;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const summaries = t2;
    let t3;
    if ($[3] !== summaries) {
        t3 = summaries.filter(_TeacherLoadCardSummariesFilter);
        $[3] = summaries;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const unmarked = t3;
    const marked = summaries.length - unmarked.length;
    let t4;
    let t5;
    let t6;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            opacity: 0,
            y: 10
        };
        t5 = {
            opacity: 1,
            y: 0
        };
        t6 = {
            duration: 0.35,
            ease: "easeOut"
        };
        $[5] = t4;
        $[6] = t5;
        $[7] = t6;
    } else {
        t4 = $[5];
        t5 = $[6];
        t6 = $[7];
    }
    const t7 = `relative overflow-hidden shadow-sm ${unmarked.length > 0 ? "border-blue-200/70 dark:border-blue-500/25 bg-gradient-to-br from-blue-50 via-white to-white dark:from-blue-500/10 dark:via-slate-900 dark:to-slate-900" : ""}`;
    let t8;
    if ($[8] !== unmarked.length) {
        t8 = unmarked.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-blue-400/20 blur-2xl"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 184,
            columnNumber: 33
        }, this);
        $[8] = unmarked.length;
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t10;
    let t9;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                size: 17
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 193,
                columnNumber: 128
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 193,
            columnNumber: 10
        }, this);
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-sm font-display font-semibold text-foreground",
            children: "Today's sections"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 194,
            columnNumber: 11
        }, this);
        $[10] = t10;
        $[11] = t9;
    } else {
        t10 = $[10];
        t9 = $[11];
    }
    let t11;
    if ($[12] !== marked || $[13] !== summaries.length) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: "pb-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2",
                children: [
                    t9,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            t10,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[11px] text-slate-500 dark:text-slate-400",
                                children: [
                                    marked,
                                    "/",
                                    summaries.length,
                                    " marked"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                                lineNumber: 203,
                                columnNumber: 95
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                        lineNumber: 203,
                        columnNumber: 85
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 203,
                columnNumber: 40
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 203,
            columnNumber: 11
        }, this);
        $[12] = marked;
        $[13] = summaries.length;
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    let t12;
    if ($[15] !== summaries.length || $[16] !== unmarked.length) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "pt-0",
            children: summaries.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: "No classes scheduled for today."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 212,
                columnNumber: 67
            }, this) : unmarked.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border border-blue-200/60 dark:border-blue-500/20 bg-white/70 dark:bg-slate-900/50 px-4 py-3.5 mb-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$alarm$2d$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlarmClock$3e$__["AlarmClock"], {
                                    size: 13,
                                    className: "text-blue-500"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                                    lineNumber: 212,
                                    columnNumber: 383
                                }, this),
                                unmarked.length,
                                " section",
                                unmarked.length === 1 ? "" : "s",
                                " still need attendance"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                            lineNumber: 212,
                            columnNumber: 274
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                        lineNumber: 212,
                        columnNumber: 146
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        asChild: true,
                        size: "sm",
                        className: "w-full gap-1.5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/dashboard/attendance",
                            children: [
                                "Take attendance ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    size: 13
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                                    lineNumber: 212,
                                    columnNumber: 635
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                            lineNumber: 212,
                            columnNumber: 584
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                        lineNumber: 212,
                        columnNumber: 524
                    }, this)
                ]
            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[11px] font-medium text-emerald-600 dark:text-emerald-400 py-1",
                children: "All sections marked for today."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 212,
                columnNumber: 681
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 212,
            columnNumber: 11
        }, this);
        $[15] = summaries.length;
        $[16] = unmarked.length;
        $[17] = t12;
    } else {
        t12 = $[17];
    }
    let t13;
    if ($[18] !== t11 || $[19] !== t12 || $[20] !== t7 || $[21] !== t8) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t4,
            animate: t5,
            transition: t6,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: t7,
                children: [
                    t8,
                    t11,
                    t12
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 221,
                columnNumber: 65
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[18] = t11;
        $[19] = t12;
        $[20] = t7;
        $[21] = t8;
        $[22] = t13;
    } else {
        t13 = $[22];
    }
    return t13;
}
_c1 = TeacherLoadCard;
/* ---------------------------- SmartSidePanel (export) ---------------------------- */ function _TeacherLoadCardSummariesFilter(s) {
    return !s.total || s.total === 0;
}
function SmartSidePanel(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(13);
    if ($[0] !== "df4cbb6ccaa7c12705906a7b25a4a34cc90d7be11287b377c9d0ed4e9fdda09a") {
        for(let $i = 0; $i < 13; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "df4cbb6ccaa7c12705906a7b25a4a34cc90d7be11287b377c9d0ed4e9fdda09a";
    }
    const { isStudent, isTeacher, data } = t0;
    if (isStudent) {
        const hasPendingHw = (data.homework || []).some(_SmartSidePanelAnonymous);
        if (hasPendingHw) {
            let t1;
            if ($[1] !== data.homework) {
                t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PendingHomeworkMini, {
                    homework: data.homework
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                    lineNumber: 255,
                    columnNumber: 14
                }, this);
                $[1] = data.homework;
                $[2] = t1;
            } else {
                t1 = $[2];
            }
            return t1;
        }
        let t1;
        if ($[3] !== data.events) {
            t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UpcomingEvents"], {
                events: data.events
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 265,
                columnNumber: 12
            }, this);
            $[3] = data.events;
            $[4] = t1;
        } else {
            t1 = $[4];
        }
        return t1;
    }
    if (isTeacher) {
        let t1;
        if ($[5] !== data.summaries) {
            t1 = data.summaries || [];
            $[5] = data.summaries;
            $[6] = t1;
        } else {
            t1 = $[6];
        }
        const summaries = t1;
        if (summaries.length > 0) {
            let t2;
            if ($[7] !== summaries) {
                t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TeacherLoadCard, {
                    summaries: summaries
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                    lineNumber: 286,
                    columnNumber: 14
                }, this);
                $[7] = summaries;
                $[8] = t2;
            } else {
                t2 = $[8];
            }
            return t2;
        }
        let t2;
        if ($[9] !== data.events) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UpcomingEvents"], {
                events: data.events
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
                lineNumber: 296,
                columnNumber: 12
            }, this);
            $[9] = data.events;
            $[10] = t2;
        } else {
            t2 = $[10];
        }
        return t2;
    }
    let t1;
    if ($[11] !== data.events) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UpcomingEvents"], {
            events: data.events
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx",
            lineNumber: 306,
            columnNumber: 10
        }, this);
        $[11] = data.events;
        $[12] = t1;
    } else {
        t1 = $[12];
    }
    return t1;
}
_c2 = SmartSidePanel;
function _SmartSidePanelAnonymous(a) {
    return (a.submission?.status || "IN_PROGRESS") === "IN_PROGRESS";
}
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "PendingHomeworkMini");
__turbopack_context__.k.register(_c1, "TeacherLoadCard");
__turbopack_context__.k.register(_c2, "SmartSidePanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/class-performance/performance.utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared constants + pure helpers for the Class Performance module.
// Nothing in here defines categories or point values: the teacher owns those.
/** Sanity bound for a single award / category value (not a business rule). */ __turbopack_context__.s([
    "DEFAULT_SETTINGS",
    ()=>DEFAULT_SETTINGS,
    "MAX_ABS_POINTS",
    ()=>MAX_ABS_POINTS,
    "addDays",
    ()=>addDays,
    "compareRoll",
    ()=>compareRoll,
    "compareText",
    ()=>compareText,
    "dayLabel",
    ()=>dayLabel,
    "downloadText",
    ()=>downloadText,
    "formatMarks",
    ()=>formatMarks,
    "formatPoints",
    ()=>formatPoints,
    "getRange",
    ()=>getRange,
    "inRange",
    ()=>inRange,
    "leaderboardToCSV",
    ()=>leaderboardToCSV,
    "periodParams",
    ()=>periodParams,
    "pointsChipClass",
    ()=>pointsChipClass,
    "pointsToMarks",
    ()=>pointsToMarks,
    "rawMarks",
    ()=>rawMarks,
    "round2",
    ()=>round2,
    "sanitizeSettings",
    ()=>sanitizeSettings,
    "shiftAnchor",
    ()=>shiftAnchor,
    "startOfDay",
    ()=>startOfDay,
    "startOfWeek",
    ()=>startOfWeek,
    "timeLabel",
    ()=>timeLabel,
    "uid",
    ()=>uid,
    "validateCategory",
    ()=>validateCategory,
    "validateSettings",
    ()=>validateSettings,
    "ymd",
    ()=>ymd
]);
const MAX_ABS_POINTS = 1000;
const DEFAULT_SETTINGS = {
    marksEnabled: false,
    totalMarks: null,
    pointsForFull: null
};
function uid() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
const round2 = (n)=>Math.round((Number(n) + Number.EPSILON) * 100) / 100;
function compareText(a, b) {
    return String(a ?? "").localeCompare(String(b ?? ""), undefined, {
        numeric: true,
        sensitivity: "base"
    });
}
function formatPoints(p) {
    const n = round2(p) || 0;
    return `${n > 0 ? "+" : ""}${n}`;
}
function pointsChipClass(p) {
    if (p < 0) return "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300";
    if (p > 0) return "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
    return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";
}
function decimalsOk(n) {
    return Math.abs(n * 100 - Math.round(n * 100)) < 1e-6;
}
function validateCategory(label, points, categories = [], editingId = null) {
    const name = String(label || "").trim();
    if (name.length < 2) return "Enter a category name (at least 2 characters).";
    if (name.length > 40) return "Category name is too long (max 40 characters).";
    if (categories.some((c)=>c.id !== editingId && c.label.trim().toLowerCase() === name.toLowerCase())) {
        return "You already have a category with this name.";
    }
    const n = Number(points);
    if (points === "" || points === null || Number.isNaN(n)) return "Enter the points value.";
    if (!decimalsOk(n)) return "Use at most 2 decimal places.";
    if (n === 0) return "Points can't be zero.";
    if (Math.abs(n) > MAX_ABS_POINTS) return `Points must be between -${MAX_ABS_POINTS} and ${MAX_ABS_POINTS}.`;
    return "";
}
function validateSettings(totalMarks, pointsForFull) {
    const t = Number(totalMarks);
    const p = Number(pointsForFull);
    if (totalMarks === "" || Number.isNaN(t) || t <= 0) return "Enter the total marks (greater than 0).";
    if (!decimalsOk(t) || t > MAX_ABS_POINTS) return "Total marks must have at most 2 decimals and not exceed 1000.";
    if (pointsForFull === "" || Number.isNaN(p) || p <= 0) return "Enter the points needed for full marks (greater than 0).";
    if (!decimalsOk(p) || p > MAX_ABS_POINTS * 100) return "Points for full marks must have at most 2 decimals.";
    return "";
}
function sanitizeSettings(s) {
    const t = Number(s?.totalMarks);
    const p = Number(s?.pointsForFull);
    const valid = s?.marksEnabled && !validateSettings(t, p);
    return valid ? {
        marksEnabled: true,
        totalMarks: t,
        pointsForFull: p
    } : {
        ...DEFAULT_SETTINGS
    };
}
function rawMarks(points, settings) {
    if (!settings?.marksEnabled) return null;
    return round2(Number(points) / settings.pointsForFull * settings.totalMarks);
}
function pointsToMarks(points, settings) {
    const raw = rawMarks(points, settings);
    if (raw === null) return null;
    return Math.max(0, Math.min(settings.totalMarks, raw));
}
const formatMarks = (n)=>String(round2(n));
function startOfDay(d) {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
}
function addDays(d, n) {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;
}
function startOfWeek(d) {
    const x = startOfDay(d);
    const dow = x.getDay(); // 0 = Sun
    return addDays(x, dow === 0 ? -6 : 1 - dow);
}
function ymd(d) {
    const p = (n)=>String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
const fmtShort = (d)=>d.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short"
    });
function getRange(period, anchor) {
    if (period === "month") {
        const start = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
        const end = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 1);
        return {
            start,
            end,
            label: start.toLocaleDateString(undefined, {
                month: "long",
                year: "numeric"
            })
        };
    }
    const start = startOfWeek(anchor);
    const end = addDays(start, 7);
    const last = addDays(end, -1);
    return {
        start,
        end,
        label: `${fmtShort(start)} – ${fmtShort(last)}, ${last.getFullYear()}`
    };
}
function shiftAnchor(period, anchor, dir) {
    if (period === "month") return new Date(anchor.getFullYear(), anchor.getMonth() + dir, 1);
    return addDays(anchor, 7 * dir);
}
function inRange(ts, range) {
    const t = new Date(ts).getTime();
    return t >= range.start.getTime() && t < range.end.getTime();
}
function dayLabel(ts) {
    const d = startOfDay(ts);
    const today = startOfDay(new Date());
    if (d.getTime() === today.getTime()) return "Today";
    if (d.getTime() === addDays(today, -1).getTime()) return "Yesterday";
    return d.toLocaleDateString(undefined, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}
function timeLabel(ts) {
    return new Date(ts).toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit"
    });
}
function compareRoll(a, b) {
    return compareText(a.roll, b.roll);
}
function periodParams(period, offset, baseDate) {
    const anchor = shiftAnchor(period, baseDate, offset);
    const range = getRange(period, anchor);
    const prev = getRange(period, shiftAnchor(period, anchor, -1));
    return {
        range,
        params: {
            from: range.start.toISOString(),
            to: range.end.toISOString(),
            prevFrom: prev.start.toISOString(),
            prevTo: prev.end.toISOString()
        }
    };
}
/* ------------------------------ CSV ------------------------------ */ function csvCell(v) {
    let s = String(v ?? "");
    // Neutralise spreadsheet formula injection.
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
}
function leaderboardToCSV(rows, settings) {
    const withMarks = !!settings?.marksEnabled;
    const head = [
        "Rank",
        "Roll No",
        "Name",
        "Points",
        "Actions",
        ...withMarks ? [
            `Marks (out of ${settings.totalMarks})`
        ] : []
    ];
    const lines = rows.map((r)=>[
            r.rank,
            r.roll,
            r.name,
            r.points,
            r.count,
            ...withMarks ? [
                formatMarks(r.marks)
            ] : []
        ]);
    return [
        head,
        ...lines
    ].map((l)=>l.map(csvCell).join(",")).join("\r\n");
}
function downloadText(filename, text, type = "text/csv;charset=utf-8") {
    const blob = new Blob([
        "\ufeff" + text
    ], {
        type
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PerformanceSnapshot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-client] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/class-performance/performance.utils.js [app-client] (ecmascript)");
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
function Row(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(8);
    if ($[0] !== "563ffe35820db665cd88e9e2a09ac32375c4c8f7d5e64603f59d275610a5882d") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "563ffe35820db665cd88e9e2a09ac32375c4c8f7d5e64603f59d275610a5882d";
    }
    const { label, value } = t0;
    let t1;
    if ($[1] !== label) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs text-slate-500 dark:text-slate-400",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
            lineNumber: 24,
            columnNumber: 10
        }, this);
        $[1] = label;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== value) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-sm font-extrabold text-foreground tabular-nums truncate",
            children: value
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
            lineNumber: 32,
            columnNumber: 10
        }, this);
        $[3] = value;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== t1 || $[6] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between gap-3 rounded-xl border border-slate-100 dark:border-slate-800 px-3 py-2",
            children: [
                t1,
                t2
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
            lineNumber: 40,
            columnNumber: 10
        }, this);
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    return t3;
}
_c = Row;
function PerformanceSnapshot(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "563ffe35820db665cd88e9e2a09ac32375c4c8f7d5e64603f59d275610a5882d") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "563ffe35820db665cd88e9e2a09ac32375c4c8f7d5e64603f59d275610a5882d";
    }
    const { role } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            loading: true,
            data: null,
            empty: false
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    let t2;
    let t3;
    if ($[2] !== role) {
        t2 = ({
            "PerformanceSnapshot[useEffect()]": ()=>{
                let cancelled = false;
                const now = new Date();
                const done = {
                    "PerformanceSnapshot[useEffect() > done]": (patch)=>!cancelled && setState({
                            loading: false,
                            data: null,
                            empty: false,
                            ...patch
                        })
                }["PerformanceSnapshot[useEffect() > done]"];
                if (role === "teacher") {
                    const from = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["startOfDay"])(now);
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getPerformanceTeacherSnapshot({
                        from: from.toISOString(),
                        to: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(from, 1).toISOString()
                    }).then({
                        "PerformanceSnapshot[useEffect() > (anonymous)()]": (r)=>done({
                                data: r.data
                            })
                    }["PerformanceSnapshot[useEffect() > (anonymous)()]"]).catch({
                        "PerformanceSnapshot[useEffect() > (anonymous)()]": ()=>done({
                                empty: true
                            })
                    }["PerformanceSnapshot[useEffect() > (anonymous)()]"]);
                } else {
                    const week = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRange"])("week", now);
                    const prev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRange"])("week", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(week.start, -7));
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyPerformance({
                        from: week.start.toISOString(),
                        to: week.end.toISOString(),
                        prevFrom: prev.start.toISOString(),
                        prevTo: prev.end.toISOString()
                    }).then({
                        "PerformanceSnapshot[useEffect() > (anonymous)()]": (r_0)=>done({
                                data: r_0.data
                            })
                    }["PerformanceSnapshot[useEffect() > (anonymous)()]"]).catch({
                        "PerformanceSnapshot[useEffect() > (anonymous)()]": ()=>done({
                                empty: true
                            })
                    }["PerformanceSnapshot[useEffect() > (anonymous)()]"]);
                }
                return ()=>{
                    cancelled = true;
                };
            }
        })["PerformanceSnapshot[useEffect()]"];
        t3 = [
            role
        ];
        $[2] = role;
        $[3] = t2;
        $[4] = t3;
    } else {
        t2 = $[3];
        t3 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    const { loading, data, empty } = state;
    const t4 = role === "teacher" ? "Points you awarded today" : "Your standing this week";
    let t5;
    if ($[5] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: "p-0 pb-3",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                title: "Class performance",
                subtitle: t4,
                href: "/dashboard/class-performance",
                action: "Open"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                lineNumber: 143,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
            lineNumber: 143,
            columnNumber: 10
        }, this);
        $[5] = t4;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] !== data || $[8] !== empty || $[9] !== loading || $[10] !== role) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "p-0 space-y-2",
            children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: "Loading…"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                lineNumber: 151,
                columnNumber: 60
            }, this) : empty || !data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: "Performance data isn't available yet."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                lineNumber: 151,
                columnNumber: 109
            }, this) : role === "teacher" ? data.awards === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                        size: 14,
                        className: "inline mr-1.5 -mt-0.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 221
                    }, this),
                    "No points awarded today."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                lineNumber: 151,
                columnNumber: 211
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        label: "Net points today",
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPoints"])(data.points)
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 315
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        label: "Awards given",
                        value: data.awards
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 381
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        label: "Students recognised",
                        value: data.students
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 429
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        label: "Top today",
                        value: data.top ? `${data.top.name} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPoints"])(data.top.points)})` : "\u2014"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 486
                    }, this)
                ]
            }, void 0, true) : data.me ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        label: "Your rank",
                        value: `#${data.me.rank} of ${data.classSize}`
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 613
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        label: "Points this week",
                        value: data.me.points
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 686
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        label: "Vs last week",
                        value: data.me.delta ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$class$2d$performance$2f$performance$2e$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPoints"])(data.me.delta) : "No change"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                        lineNumber: 151,
                        columnNumber: 741
                    }, this),
                    data.rows.filter(_PerformanceSnapshotDataRowsFilter).slice(0, 3).map({
                        "PerformanceSnapshot[(anonymous)()]": (r_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                label: `#${r_2.rank} ${r_2.id === data.meId ? "You" : r_2.name}`,
                                value: `${r_2.points} pts`
                            }, r_2.id, false, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                                lineNumber: 152,
                                columnNumber: 56
                            }, this)
                    }["PerformanceSnapshot[(anonymous)()]"])
                ]
            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: "No points yet this week."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
                lineNumber: 153,
                columnNumber: 56
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
            lineNumber: 151,
            columnNumber: 10
        }, this);
        $[7] = data;
        $[8] = empty;
        $[9] = loading;
        $[10] = role;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t5 || $[13] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "p-4 pt-4 shadow-sm lg:col-span-1",
            children: [
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx",
            lineNumber: 164,
            columnNumber: 10
        }, this);
        $[12] = t5;
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    return t7;
}
_s(PerformanceSnapshot, "thmyqKoqfT95L6XLuWa7szQ9CF8=");
_c1 = PerformanceSnapshot;
function _PerformanceSnapshotDataRowsFilter(r_1) {
    return r_1.points > 0;
}
var _c, _c1;
__turbopack_context__.k.register(_c, "Row");
__turbopack_context__.k.register(_c1, "PerformanceSnapshot");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActivityFeed",
    ()=>ActivityFeed,
    "FocusPanel",
    ()=>FocusPanel,
    "GoalRing",
    ()=>GoalRing,
    "HomeworkProgress",
    ()=>HomeworkProgress,
    "NeedsAttention",
    ()=>NeedsAttention
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-plus.mjs [app-client] (ecmascript) <export default as UserPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-check.mjs [app-client] (ecmascript) <export default as ClipboardCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hourglass$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hourglass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/hourglass.mjs [app-client] (ecmascript) <export default as Hourglass>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)");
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
/* ---------------------------- GoalRing ---------------------------- */ const RING_TONES = {
    violet: "#6366F1",
    green: "#10B981",
    orange: "#F59E0B",
    blue: "#3B82F6",
    rose: "#F43F5E"
};
function GoalRing(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(33);
    if ($[0] !== "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c") {
        for(let $i = 0; $i < 33; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c";
    }
    const { label, pct, tone: t1, sub, compareTo } = t0;
    const tone = t1 === undefined ? "violet" : t1;
    const value = Math.max(0, Math.min(100, Number(pct) || 0));
    const c = 2 * Math.PI * 34;
    const offset = c - value / 100 * c;
    const toneColor = RING_TONES[tone] || RING_TONES.violet;
    const delta = compareTo != null ? Math.round((value - compareTo) * 10) / 10 : null;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "40",
            cy: "40",
            r: 34,
            fill: "none",
            strokeWidth: "8",
            className: "stroke-slate-100 dark:stroke-slate-800"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    let t3;
    if ($[2] !== compareTo) {
        t3 = compareTo != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: "40",
            cy: "40",
            r: 34,
            fill: "none",
            strokeWidth: "2",
            strokeDasharray: "2 4",
            className: "stroke-slate-400 dark:stroke-slate-400",
            style: {
                strokeDashoffset: c - Math.max(0, Math.min(100, compareTo)) / 100 * c
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 50,
            columnNumber: 31
        }, this);
        $[2] = compareTo;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            strokeDashoffset: c
        };
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    let t5;
    if ($[5] !== offset) {
        t5 = {
            strokeDashoffset: offset
        };
        $[5] = offset;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = {
            duration: 1,
            ease: "easeOut"
        };
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== t5 || $[9] !== toneColor) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].circle, {
            cx: "40",
            cy: "40",
            r: 34,
            fill: "none",
            strokeWidth: "8",
            strokeLinecap: "round",
            stroke: toneColor,
            strokeDasharray: c,
            initial: t4,
            animate: t5,
            transition: t6
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[8] = t5;
        $[9] = toneColor;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== t3 || $[12] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 80 80",
            className: "h-20 w-20 -rotate-90",
            children: [
                t2,
                t3,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 98,
            columnNumber: 10
        }, this);
        $[11] = t3;
        $[12] = t7;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== value) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-sm font-mono font-bold text-foreground",
                children: [
                    value,
                    "%"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 107,
                columnNumber: 77
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 107,
            columnNumber: 10
        }, this);
        $[14] = value;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] !== t8 || $[17] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative h-20 w-20 shrink-0",
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 115,
            columnNumber: 11
        }, this);
        $[16] = t8;
        $[17] = t9;
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    let t11;
    if ($[19] !== label) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs font-bold text-slate-700 dark:text-slate-200",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 124,
            columnNumber: 11
        }, this);
        $[19] = label;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== sub) {
        t12 = sub ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-[11px] text-slate-400 dark:text-slate-500 mt-0.5",
            children: sub
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 132,
            columnNumber: 17
        }, this) : null;
        $[21] = sub;
        $[22] = t12;
    } else {
        t12 = $[22];
    }
    let t13;
    if ($[23] !== compareTo || $[24] !== delta) {
        t13 = delta != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: `inline-flex items-center gap-1 text-[10px] font-bold mt-1 px-1.5 py-0.5 rounded-full ${delta >= 0 ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/15" : "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15"}`,
            children: [
                delta >= 0 ? "+" : "",
                delta,
                "% vs ",
                compareTo,
                "% target"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 140,
            columnNumber: 28
        }, this);
        $[23] = compareTo;
        $[24] = delta;
        $[25] = t13;
    } else {
        t13 = $[25];
    }
    let t14;
    if ($[26] !== t11 || $[27] !== t12 || $[28] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-w-0",
            children: [
                t11,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 149,
            columnNumber: 11
        }, this);
        $[26] = t11;
        $[27] = t12;
        $[28] = t13;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== t10 || $[31] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-4",
            children: [
                t10,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 159,
            columnNumber: 11
        }, this);
        $[30] = t10;
        $[31] = t14;
        $[32] = t15;
    } else {
        t15 = $[32];
    }
    return t15;
}
_c = GoalRing;
/* ---------------------------- ActivityFeed ---------------------------- */ // `href` points each role's "View all" link at the page where that
// activity actually lives, since there's no dedicated activity-log route.
const FEED_THEME = {
    principal: {
        accent: "violet",
        title: "School activity",
        subtitle: "What's changed across the school",
        href: "/dashboard/events"
    },
    teacher: {
        accent: "blue",
        title: "Class activity",
        subtitle: "What's changed in your sections",
        href: "/dashboard/attendance"
    },
    student: {
        accent: "green",
        title: "My activity",
        subtitle: "Your recent updates",
        href: "/dashboard/academics"
    }
};
function buildActivityItems({ isStudent, isTeacher, data }) {
    const items = [];
    if (isStudent) {
        (data.homework || []).slice(0, 6).forEach((a)=>{
            const status = a.submission?.status || "IN_PROGRESS";
            items.push({
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
                tone: status === "GRADED" ? "green" : status === "SUBMITTED" ? "blue" : "orange",
                title: status === "GRADED" ? `Graded: ${a.title || a.subject || "Assignment"}` : status === "SUBMITTED" ? `Submitted: ${a.title || a.subject || "Assignment"}` : `New assignment: ${a.title || a.subject || "Assignment"}`,
                time: a.dueDate ? new Date(a.dueDate) : null
            });
        });
    } else if (isTeacher) {
        (data.summaries || []).slice(0, 6).forEach((s)=>{
            const marked = s.total > 0;
            items.push({
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
                tone: marked ? "green" : "orange",
                title: marked ? `Attendance marked for ${s.classSection}` : `Attendance pending for ${s.classSection}`,
                time: null
            });
        });
    } else {
        (data.events || []).slice(0, 6).forEach((e)=>{
            items.push({
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__["UserPlus"],
                tone: "violet",
                title: e.title || "School event",
                time: e.date ? new Date(e.date) : null
            });
        });
    }
    return items;
}
function ActivityFeed(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(27);
    if ($[0] !== "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c") {
        for(let $i = 0; $i < 27; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c";
    }
    const { isStudent, isTeacher, data } = t0;
    let t1;
    if ($[1] !== data || $[2] !== isStudent || $[3] !== isTeacher) {
        t1 = buildActivityItems({
            isStudent,
            isTeacher,
            data
        });
        $[1] = data;
        $[2] = isStudent;
        $[3] = isTeacher;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    const items = t1;
    const roleKey = isStudent ? "student" : isTeacher ? "teacher" : "principal";
    const theme = FEED_THEME[roleKey];
    const compact = roleKey === "student";
    const { page, pageCount, pageItems, next, prev } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePagedItems"])(items, compact ? 4 : 4);
    const t2 = `shadow-sm overflow-hidden ${compact ? "h-full" : ""}`;
    const t3 = RING_TONES[theme.accent === "green" ? "green" : theme.accent];
    let t4;
    if ($[5] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-1 w-full",
            style: {
                backgroundColor: t3
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 273,
            columnNumber: 10
        }, this);
        $[5] = t3;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    const t5 = compact ? "pb-1.5 pt-4" : "pb-2";
    let t6;
    if ($[7] !== theme.href || $[8] !== theme.subtitle || $[9] !== theme.title) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
            title: theme.title,
            subtitle: theme.subtitle,
            href: theme.href,
            action: "View all"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 284,
            columnNumber: 10
        }, this);
        $[7] = theme.href;
        $[8] = theme.subtitle;
        $[9] = theme.title;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== t5 || $[12] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: t5,
            children: t6
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 294,
            columnNumber: 10
        }, this);
        $[11] = t5;
        $[12] = t6;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== compact || $[15] !== items.length || $[16] !== next || $[17] !== page || $[18] !== pageCount || $[19] !== pageItems || $[20] !== prev) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "pt-0",
            children: items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: "Nothing new to show right now."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 303,
                columnNumber: 62
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `relative pl-4 ${compact ? "space-y-3" : "space-y-4"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute left-[7px] top-1 bottom-1 w-px bg-slate-100 dark:bg-slate-800"
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                lineNumber: 303,
                                columnNumber: 190
                            }, this),
                            pageItems.map({
                                "ActivityFeed[pageItems.map()]": (it, i)=>{
                                    const Icon = it.icon;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            x: -6
                                        },
                                        animate: {
                                            opacity: 1,
                                            x: 0
                                        },
                                        transition: {
                                            delay: i * 0.06
                                        },
                                        className: "relative flex items-start gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `absolute -left-4 mt-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-white dark:ring-slate-900 ${it.tone === "green" ? "bg-emerald-500" : it.tone === "orange" ? "bg-amber-500" : it.tone === "blue" ? "bg-blue-500" : "bg-violet-500"}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 314,
                                                columnNumber: 62
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                size: 13,
                                                className: "mt-0.5 text-slate-300 dark:text-slate-600 shrink-0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 314,
                                                columnNumber: 341
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0 flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-medium text-slate-700 dark:text-slate-200 truncate",
                                                        children: it.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                        lineNumber: 314,
                                                        columnNumber: 454
                                                    }, this),
                                                    it.time && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[10px] text-slate-400 dark:text-slate-500 mt-0.5",
                                                        children: it.time.toLocaleDateString("en-US", {
                                                            month: "short",
                                                            day: "numeric"
                                                        })
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                        lineNumber: 314,
                                                        columnNumber: 559
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 314,
                                                columnNumber: 422
                                            }, this)
                                        ]
                                    }, `${page}-${i}`, true, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                        lineNumber: 306,
                                        columnNumber: 22
                                    }, this);
                                }
                            }["ActivityFeed[pageItems.map()]"])
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 303,
                        columnNumber: 118
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardPagination"], {
                        page: page,
                        pageCount: pageCount,
                        onPrev: prev,
                        onNext: next
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 319,
                        columnNumber: 53
                    }, this)
                ]
            }, void 0, true)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 303,
            columnNumber: 10
        }, this);
        $[14] = compact;
        $[15] = items.length;
        $[16] = next;
        $[17] = page;
        $[18] = pageCount;
        $[19] = pageItems;
        $[20] = prev;
        $[21] = t8;
    } else {
        t8 = $[21];
    }
    let t9;
    if ($[22] !== t2 || $[23] !== t4 || $[24] !== t7 || $[25] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: t2,
            children: [
                t4,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 333,
            columnNumber: 10
        }, this);
        $[22] = t2;
        $[23] = t4;
        $[24] = t7;
        $[25] = t8;
        $[26] = t9;
    } else {
        t9 = $[26];
    }
    return t9;
}
_s(ActivityFeed, "Wk6APJ5ovPJ7VP0+d3O5PjIRIsA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePagedItems"]
    ];
});
_c1 = ActivityFeed;
function FocusPanel(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(42);
    if ($[0] !== "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c") {
        for(let $i = 0; $i < 42; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c";
    }
    const { isStudent, isTeacher, data: t1, teacherDerived } = t0;
    let t2;
    if ($[1] !== t1) {
        t2 = t1 === undefined ? {} : t1;
        $[1] = t1;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const data = t2;
    if (isStudent) {
        const att = data?.attendance;
        const pct = att?.attendancePct ?? 0;
        const strong = pct >= 90;
        let t3;
        if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
            t3 = {
                borderTop: "3px solid #10B981"
            };
            $[3] = t3;
        } else {
            t3 = $[3];
        }
        let t4;
        if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "pb-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                    title: "At a glance",
                    subtitle: "Your attendance, today"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                    lineNumber: 385,
                    columnNumber: 41
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 385,
                columnNumber: 12
            }, this);
            $[4] = t4;
        } else {
            t4 = $[4];
        }
        const t5 = att ? `${att.present}/${att.total} periods` : "No data";
        let t6;
        if ($[5] !== pct || $[6] !== t5) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GoalRing, {
                label: "Attendance",
                pct: pct,
                tone: "green",
                sub: t5,
                compareTo: 90
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 393,
                columnNumber: 12
            }, this);
            $[5] = pct;
            $[6] = t5;
            $[7] = t6;
        } else {
            t6 = $[7];
        }
        const t7 = strong ? "text-emerald-500" : "text-slate-300 dark:text-slate-600";
        let t8;
        if ($[8] !== t7) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                size: 14,
                className: t7
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 403,
                columnNumber: 12
            }, this);
            $[8] = t7;
            $[9] = t8;
        } else {
            t8 = $[9];
        }
        const t9 = strong ? "Above target \u2014 keep it up." : "Below the 90% target this term.";
        let t10;
        if ($[10] !== t9) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
                children: t9
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 412,
                columnNumber: 13
            }, this);
            $[10] = t9;
            $[11] = t10;
        } else {
            t10 = $[11];
        }
        let t11;
        if ($[12] !== t10 || $[13] !== t8) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5",
                children: [
                    t8,
                    t10
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 420,
                columnNumber: 13
            }, this);
            $[12] = t10;
            $[13] = t8;
            $[14] = t11;
        } else {
            t11 = $[14];
        }
        let t12;
        if ($[15] !== t11 || $[16] !== t6) {
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "report-card shadow-sm h-full",
                style: t3,
                children: [
                    t4,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                        className: "pt-0 space-y-4",
                        children: [
                            t6,
                            t11
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 429,
                        columnNumber: 75
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 429,
                columnNumber: 13
            }, this);
            $[15] = t11;
            $[16] = t6;
            $[17] = t12;
        } else {
            t12 = $[17];
        }
        return t12;
    }
    if (isTeacher) {
        const clsCount = teacherDerived?.classes ?? 0;
        const subjCount = teacherDerived?.subjects ?? 0;
        const prRate = teacherDerived?.presentRate;
        let t3;
        if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "pb-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                    title: "At a glance",
                    subtitle: "Today's marking status"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                    lineNumber: 444,
                    columnNumber: 41
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 444,
                columnNumber: 12
            }, this);
            $[18] = t3;
        } else {
            t3 = $[18];
        }
        const t4 = prRate ?? 0;
        const t5 = prRate != null ? "Sections marked present rate" : "Not marked yet";
        let t6;
        if ($[19] !== t4 || $[20] !== t5) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GoalRing, {
                label: "Today's marking",
                pct: t4,
                tone: "violet",
                sub: t5,
                compareTo: 100
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 453,
                columnNumber: 12
            }, this);
            $[19] = t4;
            $[20] = t5;
            $[21] = t6;
        } else {
            t6 = $[21];
        }
        let t7;
        if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                size: 14,
                className: "text-blue-500"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 462,
                columnNumber: 12
            }, this);
            $[22] = t7;
        } else {
            t7 = $[22];
        }
        const t8 = clsCount === 1 ? "" : "es";
        const t9 = subjCount === 1 ? "" : "s";
        let t10;
        if ($[23] !== clsCount || $[24] !== subjCount || $[25] !== t8 || $[26] !== t9) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5",
                children: [
                    t7,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
                        children: [
                            clsCount,
                            " class",
                            t8,
                            " · ",
                            subjCount,
                            " subject",
                            t9
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 471,
                        columnNumber: 163
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 471,
                columnNumber: 13
            }, this);
            $[23] = clsCount;
            $[24] = subjCount;
            $[25] = t8;
            $[26] = t9;
            $[27] = t10;
        } else {
            t10 = $[27];
        }
        let t11;
        if ($[28] !== t10 || $[29] !== t6) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "shadow-sm h-full",
                children: [
                    t3,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                        className: "pt-0 space-y-4",
                        children: [
                            t6,
                            t10
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 482,
                        columnNumber: 52
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 482,
                columnNumber: 13
            }, this);
            $[28] = t10;
            $[29] = t6;
            $[30] = t11;
        } else {
            t11 = $[30];
        }
        return t11;
    }
    const s = data?.schoolStats;
    let t3;
    if ($[31] !== s) {
        t3 = s?.totalTeachers ? Math.round((s.teachersMarkedToday || 0) / s.totalTeachers * 100) : 0;
        $[31] = s;
        $[32] = t3;
    } else {
        t3 = $[32];
    }
    const markedPct = t3;
    let t4;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: "pb-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                title: "At a glance",
                subtitle: "Key ratios, today"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 503,
                columnNumber: 39
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 503,
            columnNumber: 10
        }, this);
        $[33] = t4;
    } else {
        t4 = $[33];
    }
    const t5 = s?.avgAttendancePct7d ?? 0;
    let t6;
    if ($[34] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GoalRing, {
            label: "Avg attendance",
            pct: t5,
            tone: "green",
            sub: "Last 7 days",
            compareTo: 90
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 511,
            columnNumber: 10
        }, this);
        $[34] = t5;
        $[35] = t6;
    } else {
        t6 = $[35];
    }
    let t7;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-px bg-slate-100 dark:bg-slate-800"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 519,
            columnNumber: 10
        }, this);
        $[36] = t7;
    } else {
        t7 = $[36];
    }
    let t8;
    if ($[37] !== markedPct) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GoalRing, {
            label: "Teachers marked today",
            pct: markedPct,
            tone: "orange",
            sub: "Attendance submitted",
            compareTo: 100
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 526,
            columnNumber: 10
        }, this);
        $[37] = markedPct;
        $[38] = t8;
    } else {
        t8 = $[38];
    }
    let t9;
    if ($[39] !== t6 || $[40] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "shadow-sm h-full",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "pt-0 space-y-5",
                    children: [
                        t6,
                        t7,
                        t8
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                    lineNumber: 534,
                    columnNumber: 49
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 534,
            columnNumber: 10
        }, this);
        $[39] = t6;
        $[40] = t8;
        $[41] = t9;
    } else {
        t9 = $[41];
    }
    return t9;
}
_c2 = FocusPanel;
function NeedsAttention(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c";
    }
    const { data: t1 } = t0;
    let t2;
    if ($[1] !== t1) {
        t2 = t1 === undefined ? {} : t1;
        $[1] = t1;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const data = t2;
    const s = data.schoolStats;
    const unmarkedTeachers = s ? Math.max(0, (s.totalTeachers || 0) - (s.teachersMarkedToday || 0)) : null;
    const t3 = unmarkedTeachers > 0 ? "amber" : "green";
    const t4 = s ? `${s.teachersMarkedToday}/${s.totalTeachers}` : "\u2014";
    const t5 = s ? unmarkedTeachers > 0 ? `${unmarkedTeachers} teacher${unmarkedTeachers === 1 ? "" : "s"} yet to mark today` : "All teachers marked today" : "No data";
    let t6;
    if ($[3] !== t3 || $[4] !== t4 || $[5] !== t5) {
        t6 = [
            {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__["ClipboardCheck"],
                tone: t3,
                title: "Attendance marking",
                value: t4,
                note: t5
            }
        ];
        $[3] = t3;
        $[4] = t4;
        $[5] = t5;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    const rows = t6;
    const t7 = unmarkedTeachers > 0 ? "#F59E0B" : "#10B981";
    let t8;
    if ($[7] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-1 w-full",
            style: {
                backgroundColor: t7
            }
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 596,
            columnNumber: 10
        }, this);
        $[7] = t7;
        $[8] = t8;
    } else {
        t8 = $[8];
    }
    let t9;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: "pb-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                title: "Needs attention",
                subtitle: "Today's open items"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 606,
                columnNumber: 39
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 606,
            columnNumber: 10
        }, this);
        $[9] = t9;
    } else {
        t9 = $[9];
    }
    let t10;
    if ($[10] !== rows) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "pt-0 space-y-2.5",
            children: rows.map(_NeedsAttentionRowsMap)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 613,
            columnNumber: 11
        }, this);
        $[10] = rows;
        $[11] = t10;
    } else {
        t10 = $[11];
    }
    let t11;
    if ($[12] !== t10 || $[13] !== t8) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "shadow-sm h-full overflow-hidden",
            children: [
                t8,
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 621,
            columnNumber: 11
        }, this);
        $[12] = t10;
        $[13] = t8;
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    return t11;
}
_c3 = NeedsAttention;
/* ---------------------------- HomeworkProgress (Student) ---------------------------- */ //
// Fills the slot next to "My attendance mix" on the student overview.
// Breaks down the student's own homework list (already in `data.homework`)
// into graded / submitted / pending counts with a simple progress bar —
// distinct from the sidebar's pending-items list, which only lists titles.
function _NeedsAttentionRowsMap(r) {
    const Icon = r.icon;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3.5 py-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${r.tone === "amber" ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                    lineNumber: 639,
                    columnNumber: 389
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 639,
                columnNumber: 170
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-slate-700 dark:text-slate-200",
                        children: r.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 639,
                        columnNumber: 446
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-400 dark:text-slate-500 truncate",
                        children: r.note
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 639,
                        columnNumber: 527
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 639,
                columnNumber: 414
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-sm font-mono font-semibold text-foreground shrink-0",
                children: r.value
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 639,
                columnNumber: 616
            }, this)
        ]
    }, r.title, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
        lineNumber: 639,
        columnNumber: 10
    }, this);
}
function HomeworkProgress(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(24);
    if ($[0] !== "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c") {
        for(let $i = 0; $i < 24; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "9264a9d4aa82b43a22ee02ffcc291621d8485132b3d1c2ba603d4cc61ba7c89c";
    }
    const { data: t1 } = t0;
    let graded;
    let gradedPct;
    let hw;
    let pending;
    let pendingPct;
    let submitted;
    let submittedPct;
    let t2;
    let total;
    if ($[1] !== t1) {
        const data = t1 === undefined ? {} : t1;
        hw = data.homework || [];
        graded = hw.filter(_HomeworkProgressHwFilter).length;
        submitted = hw.filter(_HomeworkProgressHwFilter2).length;
        pending = hw.length - graded - submitted;
        total = hw.length || 1;
        gradedPct = Math.round(graded / total * 100);
        submittedPct = Math.round(submitted / total * 100);
        pendingPct = 100 - gradedPct - submittedPct;
        bb0: {
            const scored = hw.filter(_HomeworkProgressHwFilter3);
            if (!scored.length) {
                t2 = null;
                break bb0;
            }
            const pct = scored.reduce(_HomeworkProgressScoredReduce, 0) / scored.length;
            let t3;
            if ($[11] !== pct) {
                t3 = Math.round(pct * 100);
                $[11] = pct;
                $[12] = t3;
            } else {
                t3 = $[12];
            }
            t2 = t3;
        }
        $[1] = t1;
        $[2] = graded;
        $[3] = gradedPct;
        $[4] = hw;
        $[5] = pending;
        $[6] = pendingPct;
        $[7] = submitted;
        $[8] = submittedPct;
        $[9] = t2;
        $[10] = total;
    } else {
        graded = $[2];
        gradedPct = $[3];
        hw = $[4];
        pending = $[5];
        pendingPct = $[6];
        submitted = $[7];
        submittedPct = $[8];
        t2 = $[9];
        total = $[10];
    }
    const avgScore = t2;
    let t3;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: "pb-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                title: "Homework progress",
                subtitle: "Across all assigned work"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 712,
                columnNumber: 39
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 712,
            columnNumber: 10
        }, this);
        $[13] = t3;
    } else {
        t3 = $[13];
    }
    let t4;
    if ($[14] !== avgScore || $[15] !== graded || $[16] !== gradedPct || $[17] !== hw.length || $[18] !== pending || $[19] !== pendingPct || $[20] !== submitted || $[21] !== submittedPct || $[22] !== total) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "report-card shadow-sm h-full",
            children: [
                t3,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "pt-0 space-y-4",
                    children: hw.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                        children: "No homework assigned yet."
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                        lineNumber: 719,
                        columnNumber: 120
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative h-16 w-16 shrink-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 80 80",
                                                className: "h-16 w-16 -rotate-90",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        cx: "40",
                                                        cy: "40",
                                                        r: "34",
                                                        fill: "none",
                                                        strokeWidth: "8",
                                                        className: "stroke-slate-100 dark:stroke-slate-800"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                        lineNumber: 719,
                                                        columnNumber: 315
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].circle, {
                                                        cx: "40",
                                                        cy: "40",
                                                        r: "34",
                                                        fill: "none",
                                                        strokeWidth: "8",
                                                        strokeLinecap: "round",
                                                        stroke: "#10B981",
                                                        strokeDasharray: 2 * Math.PI * 34,
                                                        initial: {
                                                            strokeDashoffset: 2 * Math.PI * 34
                                                        },
                                                        animate: {
                                                            strokeDashoffset: 2 * Math.PI * 34 * (1 - (graded + submitted) / total)
                                                        },
                                                        transition: {
                                                            duration: 1,
                                                            ease: "easeOut"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                        lineNumber: 719,
                                                        columnNumber: 427
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 719,
                                                columnNumber: 257
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-0 flex items-center justify-center",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-mono font-bold text-foreground",
                                                    children: [
                                                        Math.round((graded + submitted) / total * 100),
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                    lineNumber: 726,
                                                    columnNumber: 95
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 726,
                                                columnNumber: 28
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                        lineNumber: 719,
                                        columnNumber: 212
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-bold text-slate-700 dark:text-slate-200",
                                                children: "Completion rate"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 726,
                                                columnNumber: 250
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] text-slate-400 dark:text-slate-500 mt-0.5",
                                                children: [
                                                    graded + submitted,
                                                    "/",
                                                    hw.length,
                                                    " handed in"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 726,
                                                columnNumber: 337
                                            }, this),
                                            avgScore != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-1 text-[10px] font-bold mt-1.5 px-1.5 py-0.5 rounded-full text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/15",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                        size: 10
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                        lineNumber: 726,
                                                        columnNumber: 650
                                                    }, this),
                                                    " ",
                                                    avgScore,
                                                    "% avg score"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                                lineNumber: 726,
                                                columnNumber: 473
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                        lineNumber: 726,
                                        columnNumber: 225
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                lineNumber: 719,
                                columnNumber: 171
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-2 w-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 flex",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-full bg-emerald-500",
                                        style: {
                                            width: `${gradedPct}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                        lineNumber: 726,
                                        columnNumber: 803
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-full bg-blue-500",
                                        style: {
                                            width: `${submittedPct}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                        lineNumber: 728,
                                        columnNumber: 18
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-full bg-amber-500",
                                        style: {
                                            width: `${pendingPct}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                        lineNumber: 730,
                                        columnNumber: 18
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                lineNumber: 726,
                                columnNumber: 710
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-3 gap-2",
                                children: [
                                    {
                                        label: "Graded",
                                        val: graded,
                                        color: "text-emerald-600 dark:text-emerald-400",
                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"]
                                    },
                                    {
                                        label: "Submitted",
                                        val: submitted,
                                        color: "text-blue-600 dark:text-blue-400",
                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__["ClipboardCheck"]
                                    },
                                    {
                                        label: "Pending",
                                        val: pending,
                                        color: "text-amber-600 dark:text-amber-400",
                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hourglass$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hourglass$3e$__["Hourglass"]
                                    }
                                ].map(_HomeworkProgressAnonymous)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                                lineNumber: 732,
                                columnNumber: 24
                            }, this)
                        ]
                    }, void 0, true)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                    lineNumber: 719,
                    columnNumber: 61
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
            lineNumber: 719,
            columnNumber: 10
        }, this);
        $[14] = avgScore;
        $[15] = graded;
        $[16] = gradedPct;
        $[17] = hw.length;
        $[18] = pending;
        $[19] = pendingPct;
        $[20] = submitted;
        $[21] = submittedPct;
        $[22] = total;
        $[23] = t4;
    } else {
        t4 = $[23];
    }
    return t4;
}
_c4 = HomeworkProgress;
function _HomeworkProgressAnonymous(c) {
    const Icon = c.icon;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-center rounded-lg bg-slate-50/60 dark:bg-slate-800/40 py-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                size: 13,
                className: `mx-auto ${c.color}`
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 765,
                columnNumber: 105
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: `text-sm font-mono font-semibold mt-1 ${c.color}`,
                children: c.val
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 765,
                columnNumber: 156
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[10px] text-slate-400 dark:text-slate-500",
                children: c.label
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
                lineNumber: 765,
                columnNumber: 232
            }, this)
        ]
    }, c.label, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx",
        lineNumber: 765,
        columnNumber: 10
    }, this);
}
function _HomeworkProgressScoredReduce(acc, a_2) {
    return acc + a_2.submission.score / a_2.submission.maxScore;
}
function _HomeworkProgressHwFilter3(a_1) {
    return typeof a_1.submission?.score === "number" && typeof a_1.submission?.maxScore === "number" && a_1.submission.maxScore > 0;
}
function _HomeworkProgressHwFilter2(a_0) {
    return a_0.submission?.status === "SUBMITTED";
}
function _HomeworkProgressHwFilter(a) {
    return a.submission?.status === "GRADED";
}
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "GoalRing");
__turbopack_context__.k.register(_c1, "ActivityFeed");
__turbopack_context__.k.register(_c2, "FocusPanel");
__turbopack_context__.k.register(_c3, "NeedsAttention");
__turbopack_context__.k.register(_c4, "HomeworkProgress");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PrincipalOverview",
    ()=>PrincipalOverview,
    "StudentOverview",
    ()=>StudentOverview,
    "TeacherOverview",
    ()=>TeacherOverview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$AttendanceChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/AttendanceChart.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$PrincipalTrendChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/PrincipalTrendChart.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SmartSidePanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SmartSidePanel.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$PerformanceSnapshot$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/PerformanceSnapshot.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/ExtraSections.jsx [app-client] (ecmascript)");
// components/pages/dashboard/dashboardpage/RoleOverviews.jsx
//
// The three role-specific "main content" grids shown below the KPI cards:
// PrincipalOverview, TeacherOverview, StudentOverview.
//
// Redesign notes:
//  - Principal keeps a time-series chart (a trend of % over days is
//    inherently a line, not a same-day composition) but restyled on
//    Chart.js's "Point Styling" technique: each day's point is individually
//    shaped/colored/sized against a 90% target, so the shape itself reads
//    as signal before the tooltip does. See PrincipalTrendChart.jsx.
//  - Teacher/Student get the new Chart.js Polar Area "Radial Gradient"
//    chart (Present/Absent/Late composition) — see AttendanceChart.jsx.
//    Teacher's counts are summed across today's marked sections (no late
//    breakdown available at summary level, so Present/Absent only).
//    Student's counts come straight from their own attendance stats.
//  - The sidebar slot is content-aware via SmartSidePanel: a student
//    with pending homework sees that first; otherwise pending
//    homework; otherwise events. Teachers with unmarked sections see a
//    load/nudge card; otherwise events. Principals keep the events feed.
//  - ActivityFeed + FocusPanel are now genuinely role-differentiated
//    (accent color, copy, and ring composition change per role) rather
//    than the same generic panel reused with different props.
"use client";
;
;
;
;
;
;
;
;
;
;
;
function PrincipalOverview(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(21);
    if ($[0] !== "6836d36f8a0e0ab2c3b62df9c80385e5ddb7123bdefbfeadab9dcfa020233897") {
        for(let $i = 0; $i < 21; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6836d36f8a0e0ab2c3b62df9c80385e5ddb7123bdefbfeadab9dcfa020233897";
    }
    const { data, loading, teacherDerived } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: "p-0 pb-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                title: "Attendance trend",
                subtitle: "School-wide daily attendance rate",
                href: "/dashboard/attendance",
                action: "Details"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 55,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 55,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const t2 = data.schoolStats?.totalStudents;
    let t3;
    if ($[2] !== data.trend || $[3] !== loading || $[4] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "p-5 pt-6 shadow-sm lg:col-span-2",
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "p-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$PrincipalTrendChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        data: data.trend,
                        dataKey: "pct",
                        dateKey: "date",
                        totalStudents: t2,
                        loading: loading
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 63,
                        columnNumber: 94
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 63,
                    columnNumber: 65
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 63,
            columnNumber: 10
        }, this);
        $[2] = data.trend;
        $[3] = loading;
        $[4] = t2;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== data) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SmartSidePanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SmartSidePanel"], {
                role: "SCHOOL",
                isStudent: false,
                isTeacher: false,
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 73,
                columnNumber: 41
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 73,
            columnNumber: 10
        }, this);
        $[6] = data;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== data || $[9] !== teacherDerived) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FocusPanel"], {
                isStudent: false,
                isTeacher: false,
                data: data,
                teacherDerived: teacherDerived
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 81,
                columnNumber: 41
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 81,
            columnNumber: 10
        }, this);
        $[8] = data;
        $[9] = teacherDerived;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== data) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActivityFeed"], {
                isStudent: false,
                isTeacher: false,
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 90,
                columnNumber: 41
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        $[11] = data;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== data) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NeedsAttention"], {
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 98,
                columnNumber: 41
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 98,
            columnNumber: 10
        }, this);
        $[13] = data;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== t3 || $[16] !== t4 || $[17] !== t5 || $[18] !== t6 || $[19] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t3,
                t4,
                t5,
                t6,
                t7
            ]
        }, void 0, true);
        $[15] = t3;
        $[16] = t4;
        $[17] = t5;
        $[18] = t6;
        $[19] = t7;
        $[20] = t8;
    } else {
        t8 = $[20];
    }
    return t8;
}
_c = PrincipalOverview;
function TeacherOverview(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(61);
    if ($[0] !== "6836d36f8a0e0ab2c3b62df9c80385e5ddb7123bdefbfeadab9dcfa020233897") {
        for(let $i = 0; $i < 61; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6836d36f8a0e0ab2c3b62df9c80385e5ddb7123bdefbfeadab9dcfa020233897";
    }
    const { data, teacherDerived } = t0;
    let t1;
    if ($[1] !== data.summaries) {
        t1 = data.summaries || [];
        $[1] = data.summaries;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const summaries = t1;
    const todayPresent = summaries.reduce(_TeacherOverviewSummariesReduce, 0);
    const todayTotal = summaries.reduce(_TeacherOverviewSummariesReduce2, 0);
    const todayAbsent = Math.max(0, todayTotal - todayPresent);
    let T0;
    let T1;
    let t10;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[3] !== data || $[4] !== summaries || $[5] !== teacherDerived || $[6] !== todayAbsent || $[7] !== todayPresent) {
        const recentHomework = (data.createdHomework || []).slice(0, 4);
        let t11;
        if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "p-0 pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                    title: "Today's attendance mix",
                    subtitle: "Present vs absent across your sections",
                    href: "/dashboard/attendance",
                    action: "Take attendance"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 160,
                    columnNumber: 46
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 160,
                columnNumber: 13
            }, this);
            $[19] = t11;
        } else {
            t11 = $[19];
        }
        if ($[20] !== data.summariesWeek || $[21] !== todayAbsent || $[22] !== todayPresent) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-4 pt-4 shadow-sm lg:col-span-2",
                children: [
                    t11,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                        className: "p-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$AttendanceChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            present: todayPresent,
                            absent: todayAbsent,
                            late: 0,
                            week: data.summariesWeek
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                            lineNumber: 166,
                            columnNumber: 97
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 166,
                        columnNumber: 68
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 166,
                columnNumber: 12
            }, this);
            $[20] = data.summariesWeek;
            $[21] = todayAbsent;
            $[22] = todayPresent;
            $[23] = t7;
        } else {
            t7 = $[23];
        }
        let t12;
        if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "p-0 pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                    title: "Today's classes",
                    subtitle: "Attendance status per section"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 176,
                    columnNumber: 46
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 176,
                columnNumber: 13
            }, this);
            $[24] = t12;
        } else {
            t12 = $[24];
        }
        let t13;
        if ($[25] !== summaries.length) {
            t13 = summaries.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: "No classes scheduled for today."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 183,
                columnNumber: 39
            }, this);
            $[25] = summaries.length;
            $[26] = t13;
        } else {
            t13 = $[26];
        }
        let t14;
        if ($[27] !== summaries) {
            t14 = summaries.map(_TeacherOverviewSummariesMap);
            $[27] = summaries;
            $[28] = t14;
        } else {
            t14 = $[28];
        }
        if ($[29] !== t13 || $[30] !== t14) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-4 pt-4 shadow-sm lg:col-span-1",
                children: [
                    t12,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                        className: "p-0 space-y-2",
                        children: [
                            t13,
                            t14
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 198,
                        columnNumber: 68
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 198,
                columnNumber: 12
            }, this);
            $[29] = t13;
            $[30] = t14;
            $[31] = t8;
        } else {
            t8 = $[31];
        }
        if ($[32] !== data) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SmartSidePanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SmartSidePanel"], {
                    role: "TEACHER",
                    isStudent: false,
                    isTeacher: true,
                    data: data
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 206,
                    columnNumber: 43
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 206,
                columnNumber: 12
            }, this);
            $[32] = data;
            $[33] = t9;
        } else {
            t9 = $[33];
        }
        if ($[34] !== data || $[35] !== teacherDerived) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:col-span-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FocusPanel"], {
                    isStudent: false,
                    isTeacher: true,
                    data: data,
                    teacherDerived: teacherDerived
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 213,
                    columnNumber: 44
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 213,
                columnNumber: 13
            }, this);
            $[34] = data;
            $[35] = teacherDerived;
            $[36] = t10;
        } else {
            t10 = $[36];
        }
        T1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"];
        t5 = "p-4 pt-4 shadow-sm lg:col-span-1";
        if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "p-0 pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                    title: "Recent homework posted",
                    subtitle: "Your latest assignments",
                    href: "/dashboard/academics",
                    action: "View all"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 223,
                    columnNumber: 45
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 223,
                columnNumber: 12
            }, this);
            $[37] = t6;
        } else {
            t6 = $[37];
        }
        T0 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"];
        t2 = "p-0 space-y-2";
        t3 = recentHomework.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
            children: "You haven't posted any homework yet."
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 230,
            columnNumber: 41
        }, this);
        t4 = recentHomework.map(_TeacherOverviewRecentHomeworkMap);
        $[3] = data;
        $[4] = summaries;
        $[5] = teacherDerived;
        $[6] = todayAbsent;
        $[7] = todayPresent;
        $[8] = T0;
        $[9] = T1;
        $[10] = t10;
        $[11] = t2;
        $[12] = t3;
        $[13] = t4;
        $[14] = t5;
        $[15] = t6;
        $[16] = t7;
        $[17] = t8;
        $[18] = t9;
    } else {
        T0 = $[8];
        T1 = $[9];
        t10 = $[10];
        t2 = $[11];
        t3 = $[12];
        t4 = $[13];
        t5 = $[14];
        t6 = $[15];
        t7 = $[16];
        t8 = $[17];
        t9 = $[18];
    }
    let t11;
    if ($[38] !== T0 || $[39] !== t2 || $[40] !== t3 || $[41] !== t4) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            className: t2,
            children: [
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 263,
            columnNumber: 11
        }, this);
        $[38] = T0;
        $[39] = t2;
        $[40] = t3;
        $[41] = t4;
        $[42] = t11;
    } else {
        t11 = $[42];
    }
    let t12;
    if ($[43] !== T1 || $[44] !== t11 || $[45] !== t5 || $[46] !== t6) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T1, {
            className: t5,
            children: [
                t6,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 274,
            columnNumber: 11
        }, this);
        $[43] = T1;
        $[44] = t11;
        $[45] = t5;
        $[46] = t6;
        $[47] = t12;
    } else {
        t12 = $[47];
    }
    let t13;
    if ($[48] !== data) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActivityFeed"], {
                isStudent: false,
                isTeacher: true,
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 285,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 285,
            columnNumber: 11
        }, this);
        $[48] = data;
        $[49] = t13;
    } else {
        t13 = $[49];
    }
    let t14;
    if ($[50] !== data.events) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UpcomingEvents"], {
                events: data.events
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 293,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 293,
            columnNumber: 11
        }, this);
        $[50] = data.events;
        $[51] = t14;
    } else {
        t14 = $[51];
    }
    let t15;
    if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$PerformanceSnapshot$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            role: "teacher"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 301,
            columnNumber: 11
        }, this);
        $[52] = t15;
    } else {
        t15 = $[52];
    }
    let t16;
    if ($[53] !== t10 || $[54] !== t12 || $[55] !== t13 || $[56] !== t14 || $[57] !== t7 || $[58] !== t8 || $[59] !== t9) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t7,
                t8,
                t9,
                t10,
                t12,
                t13,
                t14,
                t15
            ]
        }, void 0, true);
        $[53] = t10;
        $[54] = t12;
        $[55] = t13;
        $[56] = t14;
        $[57] = t7;
        $[58] = t8;
        $[59] = t9;
        $[60] = t16;
    } else {
        t16 = $[60];
    }
    return t16;
}
_c1 = TeacherOverview;
/* ---------------------------- Student ---------------------------- */ function _TeacherOverviewRecentHomeworkMap(a, i_0) {
    const due = a.dueDate ? new Date(a.dueDate) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "stat-icon-box stat-icon-orange !h-9 !w-9 !rounded-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 326,
                    columnNumber: 256
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 326,
                columnNumber: 185
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-slate-700 dark:text-slate-200 truncate",
                        children: a.title || a.subject || "Assignment"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 326,
                        columnNumber: 317
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-400 dark:text-slate-500",
                        children: [
                            a.subject ? `${a.subject} · ` : "",
                            due ? `Due ${due.toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric"
                            })}` : "No due date"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 326,
                        columnNumber: 436
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 326,
                columnNumber: 285
            }, this)
        ]
    }, a._id || a.slug || i_0, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
        lineNumber: 326,
        columnNumber: 10
    }, this);
}
function _TeacherOverviewSummariesMap(s_1, i) {
    const pct = s_1.total ? Math.round(s_1.present / s_1.total * 100) : 0;
    const marked = s_1.total > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "stat-icon-box stat-icon-violet !h-9 !w-9 !rounded-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 334,
                    columnNumber: 252
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 334,
                columnNumber: 181
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-slate-700 dark:text-slate-200",
                        children: [
                            "Class ",
                            s_1.classSection
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 334,
                        columnNumber: 311
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-400 dark:text-slate-500",
                        children: s_1.subject
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 334,
                        columnNumber: 407
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 334,
                columnNumber: 279
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-right",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-mono font-semibold text-foreground",
                        children: marked ? `${s_1.present}/${s_1.total}` : "\u2014"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 334,
                        columnNumber: 520
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                        variant: "secondary",
                        className: `text-[10px] px-1.5 py-0 mt-0.5 ${!marked ? "bg-slate-100 dark:bg-slate-800 text-slate-400" : pct >= 90 ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : pct >= 75 ? "bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"}`,
                        children: marked ? `${pct}% present` : "Not marked"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 334,
                        columnNumber: 638
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 334,
                columnNumber: 492
            }, this)
        ]
    }, s_1.sectionId || i, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
        lineNumber: 334,
        columnNumber: 10
    }, this);
}
function _TeacherOverviewSummariesReduce2(acc_0, s_0) {
    return acc_0 + (s_0.total || 0);
}
function _TeacherOverviewSummariesReduce(acc, s) {
    return acc + (s.present || 0);
}
function StudentOverview(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(42);
    if ($[0] !== "6836d36f8a0e0ab2c3b62df9c80385e5ddb7123bdefbfeadab9dcfa020233897") {
        for(let $i = 0; $i < 42; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6836d36f8a0e0ab2c3b62df9c80385e5ddb7123bdefbfeadab9dcfa020233897";
    }
    const { data } = t0;
    let T0;
    let T1;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    if ($[1] !== data.homework) {
        const homework = data.homework || [];
        T1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"];
        t4 = "report-card p-4 pt-5 shadow-sm lg:col-span-2";
        if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "p-0 pb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                    title: "Pending homework",
                    subtitle: "Assignments awaiting your submission",
                    href: "/dashboard/academics",
                    action: "Open"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 365,
                    columnNumber: 45
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 365,
                columnNumber: 12
            }, this);
            $[9] = t5;
        } else {
            t5 = $[9];
        }
        T0 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"];
        t1 = "p-0 space-y-2";
        t2 = homework.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
            children: "No homework assigned yet."
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 372,
            columnNumber: 35
        }, this);
        t3 = homework.slice(0, 6).map(_StudentOverviewAnonymous);
        $[1] = data.homework;
        $[2] = T0;
        $[3] = T1;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
        $[7] = t4;
        $[8] = t5;
    } else {
        T0 = $[2];
        T1 = $[3];
        t1 = $[4];
        t2 = $[5];
        t3 = $[6];
        t4 = $[7];
        t5 = $[8];
    }
    let t6;
    if ($[10] !== T0 || $[11] !== t1 || $[12] !== t2 || $[13] !== t3) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            className: t1,
            children: [
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 393,
            columnNumber: 10
        }, this);
        $[10] = T0;
        $[11] = t1;
        $[12] = t2;
        $[13] = t3;
        $[14] = t6;
    } else {
        t6 = $[14];
    }
    let t7;
    if ($[15] !== T1 || $[16] !== t4 || $[17] !== t5 || $[18] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T1, {
            className: t4,
            children: [
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 404,
            columnNumber: 10
        }, this);
        $[15] = T1;
        $[16] = t4;
        $[17] = t5;
        $[18] = t6;
        $[19] = t7;
    } else {
        t7 = $[19];
    }
    let t8;
    if ($[20] !== data) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SmartSidePanel$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SmartSidePanel"], {
                role: "STUDENT",
                isStudent: true,
                isTeacher: false,
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 415,
                columnNumber: 41
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 415,
            columnNumber: 10
        }, this);
        $[20] = data;
        $[21] = t8;
    } else {
        t8 = $[21];
    }
    let t9;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
            className: "p-0 ",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
                title: "My attendance mix",
                subtitle: "Present / absent / late",
                href: "/dashboard/attendance",
                action: "Details"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 423,
                columnNumber: 39
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 423,
            columnNumber: 10
        }, this);
        $[22] = t9;
    } else {
        t9 = $[22];
    }
    const t10 = data.attendance?.present || 0;
    const t11 = data.attendance?.absent || 0;
    const t12 = data.attendance?.late || 0;
    let t13;
    if ($[23] !== data.attendanceWeek || $[24] !== t10 || $[25] !== t11 || $[26] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
            className: "report-card p-4 pt-5 shadow-sm lg:col-span-1",
            children: [
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "p-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$AttendanceChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        present: t10,
                        absent: t11,
                        late: t12,
                        week: data.attendanceWeek
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 433,
                        columnNumber: 107
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 433,
                    columnNumber: 78
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 433,
            columnNumber: 11
        }, this);
        $[23] = data.attendanceWeek;
        $[24] = t10;
        $[25] = t11;
        $[26] = t12;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== data) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FocusPanel"], {
                isStudent: true,
                isTeacher: false,
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 444,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 444,
            columnNumber: 11
        }, this);
        $[28] = data;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== data) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HomeworkProgress"], {
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 452,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 452,
            columnNumber: 11
        }, this);
        $[30] = data;
        $[31] = t15;
    } else {
        t15 = $[31];
    }
    let t16;
    if ($[32] !== data) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:col-span-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$ExtraSections$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActivityFeed"], {
                isStudent: true,
                isTeacher: false,
                data: data
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 460,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 460,
            columnNumber: 11
        }, this);
        $[32] = data;
        $[33] = t16;
    } else {
        t16 = $[33];
    }
    let t17;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$PerformanceSnapshot$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            role: "student"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
            lineNumber: 468,
            columnNumber: 11
        }, this);
        $[34] = t17;
    } else {
        t17 = $[34];
    }
    let t18;
    if ($[35] !== t13 || $[36] !== t14 || $[37] !== t15 || $[38] !== t16 || $[39] !== t7 || $[40] !== t8) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t7,
                t8,
                t13,
                t14,
                t15,
                t16,
                t17
            ]
        }, void 0, true);
        $[35] = t13;
        $[36] = t14;
        $[37] = t15;
        $[38] = t16;
        $[39] = t7;
        $[40] = t8;
        $[41] = t18;
    } else {
        t18 = $[41];
    }
    return t18;
}
_c2 = StudentOverview;
function _StudentOverviewAnonymous(a, i) {
    const status = a.submission?.status || "IN_PROGRESS";
    const due = a.dueDate ? new Date(a.dueDate) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3.5 py-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "stat-icon-box stat-icon-blue !h-9 !w-9 !rounded-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                    lineNumber: 491,
                    columnNumber: 252
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 491,
                columnNumber: 183
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-slate-700 dark:text-slate-200 truncate",
                        children: a.title || a.subject || "Assignment"
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 491,
                        columnNumber: 313
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-400 dark:text-slate-500",
                        children: [
                            a.subject ? `${a.subject} · ` : "",
                            due ? `Due ${due.toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric"
                            })}` : "No due date"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                        lineNumber: 491,
                        columnNumber: 432
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 491,
                columnNumber: 281
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                variant: "secondary",
                className: `shrink-0 text-[10px] px-2 py-0.5 ${status === "GRADED" ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : status === "SUBMITTED" ? "bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300" : "bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300"}`,
                children: status === "IN_PROGRESS" ? "PENDING" : status
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
                lineNumber: 494,
                columnNumber: 40
            }, this)
        ]
    }, a._id || a.slug || i, true, {
        fileName: "[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx",
        lineNumber: 491,
        columnNumber: 10
    }, this);
}
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "PrincipalOverview");
__turbopack_context__.k.register(_c1, "TeacherOverview");
__turbopack_context__.k.register(_c2, "StudentOverview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/StaffHome.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StaffHome
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/database.mjs [app-client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.mjs [app-client] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/PageWrapper.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/authStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const AUTHORITIES = [
    {
        perm: "MANAGE_ACCOUNTS",
        label: "Manage accounts",
        desc: "Create and manage student, teacher and staff accounts.",
        href: "/dashboard/insert",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"]
    },
    {
        perm: "MANAGE_ACADEMICS",
        label: "Plan academics",
        desc: "Classes, sections, teacher allocation and timetables.",
        href: "/dashboard/academics",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"]
    },
    {
        perm: "MANAGE_EVENTS",
        label: "Manage events",
        desc: "Create and edit events on the calendar.",
        href: "/dashboard/events",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"]
    }
];
function StaffHome() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "63a0cacbaeb973ec92f3d5dd7f7ae37eefb58f081074133b7250cee4f8029b91") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "63a0cacbaeb973ec92f3d5dd7f7ae37eefb58f081074133b7250cee4f8029b91";
    }
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])(_StaffHomeUseAuthStore);
    let t0;
    if ($[1] !== user?.permissions) {
        t0 = user?.permissions || [];
        $[1] = user?.permissions;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const perms = t0;
    let t1;
    if ($[3] !== perms || $[4] !== user?.name || $[5] !== user?.school?.name) {
        let t2;
        if ($[7] !== perms) {
            t2 = ({
                "StaffHome[AUTHORITIES.filter()]": (a)=>perms.includes(a.perm)
            })["StaffHome[AUTHORITIES.filter()]"];
            $[7] = perms;
            $[8] = t2;
        } else {
            t2 = $[8];
        }
        const mine = AUTHORITIES.filter(t2);
        const t3 = user?.name || "there";
        const t4 = user?.school?.name || "Your institution";
        let t5;
        if ($[9] !== t3 || $[10] !== t4) {
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardHeader"], {
                role: "STAFF",
                displayName: t3,
                schoolName: t4
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                lineNumber: 65,
                columnNumber: 12
            }, this);
            $[9] = t3;
            $[10] = t4;
            $[11] = t5;
        } else {
            t5 = $[11];
        }
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "max-w-5xl mx-auto space-y-6",
            children: [
                t5,
                mine.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "report-card p-8 text-center shadow-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                                lineNumber: 72,
                                columnNumber: 276
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                            lineNumber: 72,
                            columnNumber: 143
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-semibold text-foreground",
                            children: "No extra authorities yet"
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                            lineNumber: 72,
                            columnNumber: 308
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mx-auto mt-1 max-w-sm text-xs text-slate-500",
                            children: "Your principal can give you access to tasks such as managing accounts or planning academics. You can still view the events calendar."
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                            lineNumber: 72,
                            columnNumber: 389
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/dashboard/events",
                            className: "mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary",
                            children: [
                                "Open events ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    size: 13
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                                    lineNumber: 72,
                                    columnNumber: 713
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                            lineNumber: 72,
                            columnNumber: 585
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                    lineNumber: 72,
                    columnNumber: 88
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
                    children: mine.map(_StaffHomeMineMap)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                    lineNumber: 72,
                    columnNumber: 753
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
            lineNumber: 72,
            columnNumber: 10
        }, this);
        $[3] = perms;
        $[4] = user?.name;
        $[5] = user?.school?.name;
        $[6] = t1;
    } else {
        t1 = $[6];
    }
    return t1;
}
_s(StaffHome, "QOrrLxs+Izd52YXL1Bl0ukUVr1c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"]
    ];
});
_c = StaffHome;
function _StaffHomeMineMap(a_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: a_0.href,
        className: "report-card p-5 shadow-sm hover:border-primary/40 transition-colors flex flex-col gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "stat-icon-box stat-icon-violet",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(a_0.icon, {
                    size: 18
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                    lineNumber: 83,
                    columnNumber: 196
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                lineNumber: 83,
                columnNumber: 147
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-bold text-foreground",
                        children: a_0.label
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                        lineNumber: 83,
                        columnNumber: 230
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-slate-500 mt-0.5",
                        children: a_0.desc
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                        lineNumber: 83,
                        columnNumber: 294
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                lineNumber: 83,
                columnNumber: 225
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary",
                children: [
                    "Open ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                        size: 13
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                        lineNumber: 83,
                        columnNumber: 456
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
                lineNumber: 83,
                columnNumber: 359
            }, this)
        ]
    }, a_0.perm, true, {
        fileName: "[project]/src/components/pages/dashboard/StaffHome.jsx",
        lineNumber: 83,
        columnNumber: 10
    }, this);
}
function _StaffHomeUseAuthStore(s) {
    return s.user;
}
var _c;
__turbopack_context__.k.register(_c, "StaffHome");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/MiniBarChart.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MiniBarChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/** Lightweight bar chart (no chart lib) for small trend widgets. data: [{label, count}] */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
"use client";
;
;
function MiniBarChart(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(18);
    if ($[0] !== "72236149f3a88d5928c69fbc60e5a800143dc438c1c3a95893ddc53f3afb7b70") {
        for(let $i = 0; $i < 18; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "72236149f3a88d5928c69fbc60e5a800143dc438c1c3a95893ddc53f3afb7b70";
    }
    const { data: t1, height: t2 } = t0;
    let data;
    let height;
    let t3;
    if ($[1] !== t1 || $[2] !== t2) {
        data = t1 === undefined ? [] : t1;
        height = t2 === undefined ? 140 : t2;
        t3 = Math.max(1, ...data.map(_MiniBarChartDataMap));
        $[1] = t1;
        $[2] = t2;
        $[3] = data;
        $[4] = height;
        $[5] = t3;
    } else {
        data = $[3];
        height = $[4];
        t3 = $[5];
    }
    const max = t3;
    let t4;
    if ($[6] !== height) {
        t4 = {
            height
        };
        $[6] = height;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== data || $[9] !== height || $[10] !== max) {
        let t6;
        if ($[12] !== height || $[13] !== max) {
            t6 = ({
                "MiniBarChart[data.map()]": (d_0, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full flex-1 flex-col items-center justify-end gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300",
                                children: d_0.count
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/MiniBarChart.jsx",
                                lineNumber: 50,
                                columnNumber: 153
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full max-w-[44px] rounded-t-md bg-gradient-to-t from-indigo-600 to-indigo-400 transition-all duration-500",
                                style: {
                                    height: `${Math.max(4, d_0.count / max * (height - 44))}px`,
                                    opacity: d_0.count ? 1 : 0.25
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/MiniBarChart.jsx",
                                lineNumber: 50,
                                columnNumber: 260
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] font-medium text-slate-400",
                                children: d_0.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/admin/MiniBarChart.jsx",
                                lineNumber: 53,
                                columnNumber: 16
                            }, this)
                        ]
                    }, `${d_0.label}-${i}`, true, {
                        fileName: "[project]/src/components/admin/MiniBarChart.jsx",
                        lineNumber: 50,
                        columnNumber: 49
                    }, this)
            })["MiniBarChart[data.map()]"];
            $[12] = height;
            $[13] = max;
            $[14] = t6;
        } else {
            t6 = $[14];
        }
        t5 = data.map(t6);
        $[8] = data;
        $[9] = height;
        $[10] = max;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[15] !== t4 || $[16] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-end justify-between gap-2",
            style: t4,
            children: t5
        }, void 0, false, {
            fileName: "[project]/src/components/admin/MiniBarChart.jsx",
            lineNumber: 71,
            columnNumber: 10
        }, this);
        $[15] = t4;
        $[16] = t5;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    return t6;
}
_c = MiniBarChart;
function _MiniBarChartDataMap(d) {
    return d.count;
}
var _c;
__turbopack_context__.k.register(_c, "MiniBarChart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/StatusBadge.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActiveBadge",
    ()=>ActiveBadge,
    "STATE_TONE",
    ()=>STATE_TONE,
    "SchoolStateBadge",
    ()=>SchoolStateBadge,
    "default",
    ()=>StatusBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.js [app-client] (ecmascript)");
;
;
;
const TONES = {
    green: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20",
    red: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/20",
    amber: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20",
    blue: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20",
    violet: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20",
    slate: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
};
const STATE_TONE = {
    ACTIVE: [
        "green",
        "Active"
    ],
    TRIAL: [
        "blue",
        "Trial"
    ],
    EXPIRED: [
        "amber",
        "Expired"
    ],
    SUSPENDED: [
        "red",
        "Suspended"
    ]
};
function StatusBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "c1c9513918434cbb984c21ac6c217ef6baff31428f5bbce9387bccbc7ec2925e") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c1c9513918434cbb984c21ac6c217ef6baff31428f5bbce9387bccbc7ec2925e";
    }
    const { tone: t1, children, dot: t2, className } = t0;
    const tone = t1 === undefined ? "slate" : t1;
    const dot = t2 === undefined ? true : t2;
    const t3 = TONES[tone] || TONES.slate;
    let t4;
    if ($[1] !== className || $[2] !== t3) {
        t4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap", t3, className);
        $[1] = className;
        $[2] = t3;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] !== dot) {
        t5 = dot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "h-1.5 w-1.5 rounded-full bg-current opacity-80"
        }, void 0, false, {
            fileName: "[project]/src/components/admin/StatusBadge.jsx",
            lineNumber: 45,
            columnNumber: 16
        }, this) : null;
        $[4] = dot;
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== children || $[7] !== t4 || $[8] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t4,
            children: [
                t5,
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/admin/StatusBadge.jsx",
            lineNumber: 53,
            columnNumber: 10
        }, this);
        $[6] = children;
        $[7] = t4;
        $[8] = t5;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    return t6;
}
_c = StatusBadge;
function SchoolStateBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "c1c9513918434cbb984c21ac6c217ef6baff31428f5bbce9387bccbc7ec2925e") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c1c9513918434cbb984c21ac6c217ef6baff31428f5bbce9387bccbc7ec2925e";
    }
    const { state } = t0;
    let t1;
    if ($[1] !== state) {
        t1 = STATE_TONE[state] || [
            "slate",
            state || "\u2014"
        ];
        $[1] = state;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const [tone, label] = t1;
    let t2;
    if ($[3] !== label || $[4] !== tone) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
            tone: tone,
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/admin/StatusBadge.jsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[3] = label;
        $[4] = tone;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    return t2;
}
_c1 = SchoolStateBadge;
function ActiveBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "c1c9513918434cbb984c21ac6c217ef6baff31428f5bbce9387bccbc7ec2925e") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c1c9513918434cbb984c21ac6c217ef6baff31428f5bbce9387bccbc7ec2925e";
    }
    const { active } = t0;
    const t1 = active ? "green" : "red";
    const t2 = active ? "Active" : "Inactive";
    let t3;
    if ($[1] !== t1 || $[2] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatusBadge, {
            tone: t1,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/admin/StatusBadge.jsx",
            lineNumber: 109,
            columnNumber: 10
        }, this);
        $[1] = t1;
        $[2] = t2;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    return t3;
}
_c2 = ActiveBadge;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "StatusBadge");
__turbopack_context__.k.register(_c1, "SchoolStateBadge");
__turbopack_context__.k.register(_c2, "ActiveBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/admin/constants.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AUDIT_LABELS",
    ()=>AUDIT_LABELS,
    "INSTITUTION_LABELS",
    ()=>INSTITUTION_LABELS,
    "MODULE_FALLBACK",
    ()=>MODULE_FALLBACK,
    "PLAN_LABELS",
    ()=>PLAN_LABELS,
    "ROLE_LABELS",
    ()=>ROLE_LABELS,
    "fmtDate",
    ()=>fmtDate,
    "fmtNumber",
    ()=>fmtNumber,
    "toDateInput",
    ()=>toDateInput
]);
const INSTITUTION_LABELS = {
    SCHOOL: "School",
    COLLEGE: "College",
    UNIVERSITY: "University",
    COACHING: "Coaching / Institute",
    OTHER: "Other"
};
const PLAN_LABELS = {
    TRIAL: "Trial",
    FREE: "Free",
    BASIC: "Basic",
    STANDARD: "Standard",
    PREMIUM: "Premium",
    ENTERPRISE: "Enterprise"
};
const ROLE_LABELS = {
    SUPER_ADMIN: "Platform Admin",
    SCHOOL: "Principal",
    TEACHER: "Teacher",
    STUDENT: "Student",
    STAFF: "Staff"
};
const MODULE_FALLBACK = [
    {
        key: "attendance",
        label: "Attendance",
        description: "Daily attendance marking and reports"
    },
    {
        key: "leave",
        label: "Leave Management",
        description: "Leave requests and approvals"
    },
    {
        key: "assignments",
        label: "Assignments",
        description: "Homework, submissions and grading"
    },
    {
        key: "exams",
        label: "Exams & Results",
        description: "Exam scheduling, marks and gradebook"
    },
    {
        key: "academics",
        label: "Academics",
        description: "Timetable, syllabus, study material, diary"
    },
    {
        key: "events",
        label: "Events & Calendar",
        description: "Institution calendar and events"
    },
    {
        key: "classPerformance",
        label: "Class Performance",
        description: "Points, leaderboards and requests"
    },
    {
        key: "teacherFeedback",
        label: "Teacher Feedback",
        description: "Student feedback about teachers"
    }
];
const fmtDate = (d, withTime = false)=>{
    if (!d) return "—";
    const date = new Date(d);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        ...withTime ? {
            hour: "2-digit",
            minute: "2-digit"
        } : {}
    });
};
const fmtNumber = (n)=>new Intl.NumberFormat("en-IN").format(Number(n) || 0);
const toDateInput = (d)=>{
    if (!d) return "";
    const date = new Date(d);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
};
const AUDIT_LABELS = {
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
    "settings.update": "Changed platform settings"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/skeleton.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Skeleton",
    ()=>Skeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.js [app-client] (ecmascript)");
;
;
;
function Skeleton(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "87c2892a55d262a763ad40e0deae2745f3fcc869de30864c4a69ba13f2bb54e6") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "87c2892a55d262a763ad40e0deae2745f3fcc869de30864c4a69ba13f2bb54e6";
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
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("animate-pulse rounded-md bg-slate-200/70 dark:bg-slate-800", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/skeleton.jsx",
            lineNumber: 35,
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
_c = Skeleton;
;
var _c;
__turbopack_context__.k.register(_c, "Skeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/admin/AdminOverview.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminOverview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/building-2.mjs [app-client] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.mjs [app-client] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/PageWrapper.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/authStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$MiniBarChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/MiniBarChart.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$StatusBadge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/StatusBadge.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.jsx [app-client] (ecmascript)");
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
;
;
;
;
function Panel(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(11);
    if ($[0] !== "75fa59f6ef3c455e55252370d619ba81c9b3d72f2fee8a95d3ede0b33a114c9d") {
        for(let $i = 0; $i < 11; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "75fa59f6ef3c455e55252370d619ba81c9b3d72f2fee8a95d3ede0b33a114c9d";
    }
    const { title, subtitle, href, action, children, className: t1 } = t0;
    const className = t1 === undefined ? "" : t1;
    const t2 = `report-card p-5 pt-6 shadow-sm ${className}`;
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = {
            borderTop: "3px solid #6366F1"
        };
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    let t4;
    if ($[2] !== action || $[3] !== href || $[4] !== subtitle || $[5] !== title) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PanelHeader"], {
            title: title,
            subtitle: subtitle,
            href: href,
            action: action
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 44,
            columnNumber: 10
        }, this);
        $[2] = action;
        $[3] = href;
        $[4] = subtitle;
        $[5] = title;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== children || $[8] !== t2 || $[9] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            style: t3,
            children: [
                t4,
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 55,
            columnNumber: 10
        }, this);
        $[7] = children;
        $[8] = t2;
        $[9] = t4;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    return t5;
}
_c = Panel;
function BreakdownList(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(13);
    if ($[0] !== "75fa59f6ef3c455e55252370d619ba81c9b3d72f2fee8a95d3ede0b33a114c9d") {
        for(let $i = 0; $i < 13; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "75fa59f6ef3c455e55252370d619ba81c9b3d72f2fee8a95d3ede0b33a114c9d";
    }
    const { items, labels } = t0;
    let t1;
    if ($[1] !== items) {
        t1 = items.reduce(_BreakdownListItemsReduce, 0) || 1;
        $[1] = items;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const total = t1;
    if (!items.length) {
        let t2;
        if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                children: "No data yet."
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                lineNumber: 89,
                columnNumber: 12
            }, this);
            $[3] = t2;
        } else {
            t2 = $[3];
        }
        return t2;
    }
    let t2;
    if ($[4] !== items || $[5] !== labels || $[6] !== total) {
        let t3;
        if ($[8] !== labels || $[9] !== total) {
            t3 = ({
                "BreakdownList[items.map()]": (it)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between text-xs mb-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium text-slate-600 dark:text-slate-300",
                                        children: labels[it.key] || it.key
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                        lineNumber: 101,
                                        columnNumber: 127
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-slate-500",
                                        children: it.count
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                        lineNumber: 101,
                                        columnNumber: 225
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 101,
                                columnNumber: 63
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full rounded-full bg-indigo-500",
                                    style: {
                                        width: `${it.count / total * 100}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                    lineNumber: 101,
                                    columnNumber: 374
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 101,
                                columnNumber: 291
                            }, this)
                        ]
                    }, it.key, true, {
                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                        lineNumber: 101,
                        columnNumber: 45
                    }, this)
            })["BreakdownList[items.map()]"];
            $[8] = labels;
            $[9] = total;
            $[10] = t3;
        } else {
            t3 = $[10];
        }
        t2 = items.map(t3);
        $[4] = items;
        $[5] = labels;
        $[6] = total;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    let t3;
    if ($[11] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-3",
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 121,
            columnNumber: 10
        }, this);
        $[11] = t2;
        $[12] = t3;
    } else {
        t3 = $[12];
    }
    return t3;
}
_c1 = BreakdownList;
function _BreakdownListItemsReduce(a, b) {
    return a + b.count;
}
function AdminOverview() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "75fa59f6ef3c455e55252370d619ba81c9b3d72f2fee8a95d3ede0b33a114c9d") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "75fa59f6ef3c455e55252370d619ba81c9b3d72f2fee8a95d3ede0b33a114c9d";
    }
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])(_AdminOverviewUseAuthStore);
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "AdminOverview[useEffect()]": ()=>{
                let alive = true;
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getAdminOverview().then({
                    "AdminOverview[useEffect() > (anonymous)()]": (res)=>alive && setData(res.data)
                }["AdminOverview[useEffect() > (anonymous)()]"]).catch({
                    "AdminOverview[useEffect() > (anonymous)()]": (e)=>alive && setError(e.message)
                }["AdminOverview[useEffect() > (anonymous)()]"]);
                return ()=>{
                    alive = false;
                };
            }
        })["AdminOverview[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    const t = data?.totals;
    let t2;
    if ($[3] !== t) {
        t2 = t ? [
            {
                label: "Institutions",
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtNumber"])(t.schools),
                sub: `${t.activeSchools} active · ${t.suspendedSchools} suspended`,
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"],
                tone: "violet"
            },
            {
                label: "Students",
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtNumber"])(t.students),
                sub: "Across all institutions",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
                tone: "blue"
            },
            {
                label: "Teachers",
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtNumber"])(t.teachers),
                sub: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtNumber"])(t.staff)} non-teaching staff`,
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
                tone: "green"
            },
            {
                label: "Needs attention",
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtNumber"])(t.expiredSchools + t.expiringSoon),
                sub: `${t.expiredSchools} expired · ${t.expiringSoon} expiring in 30d`,
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"],
                tone: "orange"
            }
        ] : [];
        $[3] = t;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const stats = t2;
    const t3 = user?.name || "Admin";
    let t4;
    if ($[5] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardHeader"], {
            role: "SUPER_ADMIN",
            displayName: t3,
            schoolName: "EduSphere Platform"
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 204,
            columnNumber: 10
        }, this);
        $[5] = t3;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== error) {
        t5 = error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-rose-600",
            children: error
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 212,
            columnNumber: 18
        }, this) : null;
        $[7] = error;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    const t6 = !data && !error;
    let t7;
    if ($[9] !== stats || $[10] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatsGrid"], {
            loading: t6,
            stats: stats
        }, void 0, false, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 221,
            columnNumber: 10
        }, this);
        $[9] = stats;
        $[10] = t6;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] !== data) {
        t8 = !data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                    className: "h-64 lg:col-span-2"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 230,
                    columnNumber: 73
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                    className: "h-64"
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 230,
                    columnNumber: 116
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 230,
            columnNumber: 18
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                            title: "Institutions onboarded",
                            subtitle: "New institutions per month (last 6 months)",
                            className: "lg:col-span-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$MiniBarChart$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                data: data.growth
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 329
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                            lineNumber: 230,
                            columnNumber: 211
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                            title: "Top institutions",
                            subtitle: "By number of students",
                            children: data.topSchools.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                                children: "No students enrolled yet."
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 469
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2.5",
                                children: data.topSchools.map(_AdminOverviewDataTopSchoolsMap)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 518
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                            lineNumber: 230,
                            columnNumber: 372
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 230,
                    columnNumber: 156
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                            title: "Recently added",
                            subtitle: "Newest institutions",
                            href: "/dashboard/admin/schools",
                            action: "All",
                            children: data.recentSchools.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                                children: "No institutions yet — add your first one."
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 816
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2.5",
                                children: data.recentSchools.map(_AdminOverviewDataRecentSchoolsMap)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 881
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                            lineNumber: 230,
                            columnNumber: 675
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                            title: "Plans & types",
                            subtitle: "How the platform is used",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2",
                                                children: "By plan"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                                lineNumber: 230,
                                                columnNumber: 1080
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BreakdownList, {
                                                items: data.byPlan,
                                                labels: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PLAN_LABELS"]
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                                lineNumber: 230,
                                                columnNumber: 1177
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                        lineNumber: 230,
                                        columnNumber: 1075
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2",
                                                children: "By type"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                                lineNumber: 230,
                                                columnNumber: 1246
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BreakdownList, {
                                                items: data.byType,
                                                labels: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INSTITUTION_LABELS"]
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                                lineNumber: 230,
                                                columnNumber: 1343
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                        lineNumber: 230,
                                        columnNumber: 1241
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 1048
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                            lineNumber: 230,
                            columnNumber: 983
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                            title: "Recent activity",
                            subtitle: "Latest admin actions",
                            href: "/dashboard/admin/audit",
                            action: "Audit log",
                            children: data.recentActivity.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyRow"], {
                                children: "No activity recorded yet."
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 1576
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-3",
                                children: data.recentActivity.map(_AdminOverviewDataRecentActivityMap)
                            }, void 0, false, {
                                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                                lineNumber: 230,
                                columnNumber: 1625
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                            lineNumber: 230,
                            columnNumber: 1428
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 230,
                    columnNumber: 620
                }, this),
                data.expiring.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Panel, {
                    title: "Subscriptions expiring soon",
                    subtitle: "Renew or follow up within 30 days",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
                        children: data.expiring.map(_AdminOverviewDataExpiringMap)
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                        lineNumber: 230,
                        columnNumber: 1850
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 230,
                    columnNumber: 1762
                }, this)
            ]
        }, void 0, true);
        $[12] = data;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== t4 || $[15] !== t5 || $[16] !== t7 || $[17] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "max-w-[1600px] mx-auto space-y-6",
            children: [
                t4,
                t5,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 238,
            columnNumber: 10
        }, this);
        $[14] = t4;
        $[15] = t5;
        $[16] = t7;
        $[17] = t8;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    return t9;
}
_s(AdminOverview, "TrksORBJunER74bFIsMBAUp3aAE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"]
    ];
});
_c2 = AdminOverview;
function _AdminOverviewDataExpiringMap(s_2) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: `/dashboard/admin/schools/${s_2.slug}`,
        className: "flex items-center justify-between rounded-xl border border-amber-200/70 dark:border-amber-500/20 bg-amber-50/50 dark:bg-amber-500/5 px-3.5 py-3 hover:shadow-sm transition-all",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold text-slate-700 dark:text-slate-200 truncate",
                        children: s_2.schoolName
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                        lineNumber: 250,
                        columnNumber: 288
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-amber-700 dark:text-amber-400",
                        children: [
                            "Ends ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtDate"])(s_2.subscription?.validUntil)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                        lineNumber: 250,
                        columnNumber: 389
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                lineNumber: 250,
                columnNumber: 263
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                size: 14,
                className: "text-amber-500 shrink-0"
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                lineNumber: 250,
                columnNumber: 505
            }, this)
        ]
    }, s_2._id, true, {
        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
        lineNumber: 250,
        columnNumber: 10
    }, this);
}
function _AdminOverviewDataRecentActivityMap(a) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex items-start gap-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                    size: 12
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 253,
                    columnNumber: 202
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                lineNumber: 253,
                columnNumber: 63
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold text-slate-700 dark:text-slate-200",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUDIT_LABELS"][a.action] || a.action
                    }, void 0, false, {
                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                        lineNumber: 253,
                        columnNumber: 253
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-slate-400 truncate",
                        children: [
                            a.targetLabel || "\u2014",
                            " · ",
                            a.actorName,
                            " · ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtDate"])(a.createdAt, true)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                        lineNumber: 253,
                        columnNumber: 365
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                lineNumber: 253,
                columnNumber: 228
            }, this)
        ]
    }, a._id, true, {
        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
        lineNumber: 253,
        columnNumber: 10
    }, this);
}
function _AdminOverviewDataRecentSchoolsMap(s_1) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: `/dashboard/admin/schools/${s_1.slug}`,
            className: "flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5 hover:border-primary/40 transition-colors",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0 flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-semibold text-slate-700 dark:text-slate-200 truncate",
                            children: s_1.schoolName
                        }, void 0, false, {
                            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                            lineNumber: 256,
                            columnNumber: 295
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[11px] text-slate-400",
                            children: [
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INSTITUTION_LABELS"][s_1.institutionType] || "School",
                                " · ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtDate"])(s_1.createdAt)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                            lineNumber: 256,
                            columnNumber: 396
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 256,
                    columnNumber: 263
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$StatusBadge$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SchoolStateBadge"], {
                    state: s_1.state
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 256,
                    columnNumber: 528
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 256,
            columnNumber: 28
        }, this)
    }, s_1._id, false, {
        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
        lineNumber: 256,
        columnNumber: 10
    }, this);
}
function _AdminOverviewDataTopSchoolsMap(s_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: `/dashboard/admin/schools/${s_0.slug}`,
            className: "flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-3 py-2.5 hover:border-primary/40 transition-colors",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs font-semibold text-slate-700 dark:text-slate-200 truncate",
                    children: s_0.schoolName
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 259,
                    columnNumber: 273
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-mono text-xs text-slate-500",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtNumber"])(s_0.students)
                }, void 0, false, {
                    fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
                    lineNumber: 259,
                    columnNumber: 380
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
            lineNumber: 259,
            columnNumber: 28
        }, this)
    }, s_0._id, false, {
        fileName: "[project]/src/components/pages/dashboard/admin/AdminOverview.jsx",
        lineNumber: 259,
        columnNumber: 10
    }, this);
}
function _AdminOverviewUseAuthStore(s) {
    return s.user;
}
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Panel");
__turbopack_context__.k.register(_c1, "BreakdownList");
__turbopack_context__.k.register(_c2, "AdminOverview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/pages/dashboard/dashboardpage/useDashboardData.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDashboardData",
    ()=>useDashboardData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/helpers.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
// components/pages/dashboard/dashboardpage/useDashboardData.js
//
// Owns all dashboard KPI data fetching per role. Real API calls only.
"use client";
;
;
;
const pick = (r)=>r.status === "fulfilled" ? r.value : null;
function useDashboardData(role, isStudent, isTeacher) {
    _s();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDashboardData.useEffect": ()=>{
            if (!role) return;
            let cancelled = false;
            ({
                "useDashboardData.useEffect": async ()=>{
                    setLoading(true);
                    const todayStr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["todayISO"])();
                    try {
                        if (isStudent) {
                            const [att, hw, ev, attWeek] = await Promise.allSettled([
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyAttendance({}),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyVisibleAssignments(),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getEvents({
                                    from: todayStr
                                }),
                                // Not live on the backend yet - resolves to null until the
                                // /api/attendance/mine/week route exists; UI falls back to
                                // today-only when this is empty.
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyAttendanceWeek({})
                            ]);
                            if (cancelled) return;
                            setData({
                                attendance: pick(att)?.data?.stats || null,
                                homework: pick(hw)?.data?.assignments || [],
                                events: pick(ev)?.data || [],
                                attendanceWeek: pick(attWeek)?.data?.week || []
                            });
                        } else if (isTeacher) {
                            const [asg, sum, created, ev, sumWeek] = await Promise.allSettled([
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyAssignments(),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyTodaySummaries(),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyCreatedAssignments(),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getEvents({
                                    from: todayStr
                                }),
                                // Not live on the backend yet - resolves to null until the
                                // /api/attendance/today-summaries/week route exists; UI falls
                                // back to today-only when this is empty.
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getMyWeeklySummaries({})
                            ]);
                            if (cancelled) return;
                            setData({
                                assignments: pick(asg)?.data?.assignments || [],
                                summaries: pick(sum)?.data?.summaries || [],
                                createdHomework: pick(created)?.data?.assignments || [],
                                events: pick(ev)?.data || [],
                                summariesWeek: pick(sumWeek)?.data?.week || []
                            });
                        } else {
                            const [stats, trend, ev] = await Promise.allSettled([
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getSchoolStats(),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getSchoolAttendanceTrend({}),
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getEvents({
                                    from: todayStr
                                })
                            ]);
                            if (cancelled) return;
                            setData({
                                schoolStats: pick(stats)?.data || null,
                                trend: pick(trend)?.data?.trend || [],
                                events: pick(ev)?.data || []
                            });
                        }
                    } finally{
                        if (!cancelled) setLoading(false);
                    }
                }
            })["useDashboardData.useEffect"]();
            return ({
                "useDashboardData.useEffect": ()=>{
                    cancelled = true;
                }
            })["useDashboardData.useEffect"];
        }
    }["useDashboardData.useEffect"], [
        role,
        isStudent,
        isTeacher
    ]);
    const teacherDerived = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useDashboardData.useMemo[teacherDerived]": ()=>{
            const assignments = data.assignments || [];
            const summaries = data.summaries || [];
            const sectionIds = new Set();
            const subjects = new Set();
            for (const a of assignments){
                if (a.sectionId?._id) sectionIds.add(String(a.sectionId._id));
                (a.subjects || []).forEach({
                    "useDashboardData.useMemo[teacherDerived]": (s)=>subjects.add(s)
                }["useDashboardData.useMemo[teacherDerived]"]);
            }
            const totalToday = summaries.reduce({
                "useDashboardData.useMemo[teacherDerived].totalToday": (acc, s_0)=>acc + (s_0.total || 0)
            }["useDashboardData.useMemo[teacherDerived].totalToday"], 0);
            const presentToday = summaries.reduce({
                "useDashboardData.useMemo[teacherDerived].presentToday": (acc_0, s_1)=>acc_0 + (s_1.present || 0)
            }["useDashboardData.useMemo[teacherDerived].presentToday"], 0);
            const rate = totalToday ? Math.round(presentToday / totalToday * 100) : null;
            return {
                classes: sectionIds.size,
                subjects: subjects.size,
                homework: (data.createdHomework || []).length,
                presentRate: rate
            };
        }
    }["useDashboardData.useMemo[teacherDerived]"], [
        data.assignments,
        data.summaries,
        data.createdHomework
    ]);
    const studentDerived = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useDashboardData.useMemo[studentDerived]": ()=>{
            const hw = data.homework || [];
            const pending = hw.filter({
                "useDashboardData.useMemo[studentDerived]": (a_0)=>(a_0.submission?.status || "IN_PROGRESS") === "IN_PROGRESS"
            }["useDashboardData.useMemo[studentDerived]"]).length;
            return {
                pendingHw: pending
            };
        }
    }["useDashboardData.useMemo[studentDerived]"], [
        data.homework
    ]);
    return {
        loading,
        data,
        teacherDerived,
        studentDerived
    };
}
_s(useDashboardData, "GTwT1n6zIHyCYbZ042w48YVM5fs=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/dashboard/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DashboardHub
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/PageWrapper.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/authStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/SharedUI.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$RoleOverviews$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/RoleOverviews.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$StaffHome$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/StaffHome.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$admin$2f$AdminOverview$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/admin/AdminOverview.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$useDashboardData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/useDashboardData.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pages/dashboard/dashboardpage/helpers.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
// app/dashboard/page.jsx
"use client";
;
;
;
;
;
;
;
;
;
function DashboardHub() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "e6d4377d3e378453cf17cf8514ebffed41e4a7b8051760c96821b7c0583f4b37") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e6d4377d3e378453cf17cf8514ebffed41e4a7b8051760c96821b7c0583f4b37";
    }
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])(_DashboardHubUseAuthStore);
    const role = user?.role || null;
    if (role === "SUPER_ADMIN") {
        let t0;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$admin$2f$AdminOverview$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/dashboard/page.jsx",
                lineNumber: 27,
                columnNumber: 12
            }, this);
            $[1] = t0;
        } else {
            t0 = $[1];
        }
        return t0;
    }
    if (role === "STAFF") {
        let t0;
        if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
            t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$StaffHome$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/dashboard/page.jsx",
                lineNumber: 37,
                columnNumber: 12
            }, this);
            $[2] = t0;
        } else {
            t0 = $[2];
        }
        return t0;
    }
    let t0;
    if ($[3] !== role || $[4] !== user) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InstitutionDashboard, {
            user: user,
            role: role
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 46,
            columnNumber: 10
        }, this);
        $[3] = role;
        $[4] = user;
        $[5] = t0;
    } else {
        t0 = $[5];
    }
    return t0;
}
_s(DashboardHub, "QOrrLxs+Izd52YXL1Bl0ukUVr1c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$authStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"]
    ];
});
_c = DashboardHub;
function _DashboardHubUseAuthStore(s) {
    return s.user;
}
function InstitutionDashboard(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(35);
    if ($[0] !== "e6d4377d3e378453cf17cf8514ebffed41e4a7b8051760c96821b7c0583f4b37") {
        for(let $i = 0; $i < 35; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e6d4377d3e378453cf17cf8514ebffed41e4a7b8051760c96821b7c0583f4b37";
    }
    const { user, role } = t0;
    const isPrincipal = role === "SCHOOL";
    const isTeacher = role === "TEACHER";
    const isStudent = role === "STUDENT";
    const { loading, data, teacherDerived, studentDerived } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$useDashboardData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDashboardData"])(role, isStudent, isTeacher);
    let t1;
    if ($[1] !== data || $[2] !== isStudent || $[3] !== isTeacher || $[4] !== studentDerived || $[5] !== teacherDerived) {
        t1 = isStudent ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildStudentStats"])(data, studentDerived) : isTeacher ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildTeacherStats"])(data, teacherDerived) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildPrincipalStats"])(data);
        $[1] = data;
        $[2] = isStudent;
        $[3] = isTeacher;
        $[4] = studentDerived;
        $[5] = teacherDerived;
        $[6] = t1;
    } else {
        t1 = $[6];
    }
    const stats = t1;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getQuickActions"])(isStudent, isTeacher);
    const displayName = user?.name || "there";
    const schoolName = user?.school?.name || "EduSphere";
    let t2;
    if ($[7] !== displayName || $[8] !== role || $[9] !== schoolName) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardHeader"], {
            role: role,
            displayName: displayName,
            schoolName: schoolName
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 97,
            columnNumber: 10
        }, this);
        $[7] = displayName;
        $[8] = role;
        $[9] = schoolName;
        $[10] = t2;
    } else {
        t2 = $[10];
    }
    let t3;
    if ($[11] !== loading || $[12] !== stats) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$SharedUI$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatsGrid"], {
            loading: loading,
            stats: stats
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 107,
            columnNumber: 10
        }, this);
        $[11] = loading;
        $[12] = stats;
        $[13] = t3;
    } else {
        t3 = $[13];
    }
    let t4;
    if ($[14] !== data || $[15] !== isPrincipal || $[16] !== loading || $[17] !== teacherDerived) {
        t4 = isPrincipal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$RoleOverviews$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrincipalOverview"], {
            data: data,
            loading: loading,
            teacherDerived: teacherDerived
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 116,
            columnNumber: 25
        }, this);
        $[14] = data;
        $[15] = isPrincipal;
        $[16] = loading;
        $[17] = teacherDerived;
        $[18] = t4;
    } else {
        t4 = $[18];
    }
    let t5;
    if ($[19] !== data || $[20] !== isTeacher || $[21] !== teacherDerived) {
        t5 = isTeacher && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$RoleOverviews$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TeacherOverview"], {
            data: data,
            teacherDerived: teacherDerived
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 127,
            columnNumber: 23
        }, this);
        $[19] = data;
        $[20] = isTeacher;
        $[21] = teacherDerived;
        $[22] = t5;
    } else {
        t5 = $[22];
    }
    let t6;
    if ($[23] !== data || $[24] !== isStudent || $[25] !== studentDerived) {
        t6 = isStudent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$RoleOverviews$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StudentOverview"], {
            data: data,
            studentDerived: studentDerived
        }, void 0, false, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 137,
            columnNumber: 23
        }, this);
        $[23] = data;
        $[24] = isStudent;
        $[25] = studentDerived;
        $[26] = t6;
    } else {
        t6 = $[26];
    }
    let t7;
    if ($[27] !== t4 || $[28] !== t5 || $[29] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
            children: [
                t4,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 147,
            columnNumber: 10
        }, this);
        $[27] = t4;
        $[28] = t5;
        $[29] = t6;
        $[30] = t7;
    } else {
        t7 = $[30];
    }
    let t8;
    if ($[31] !== t2 || $[32] !== t3 || $[33] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PageWrapper$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "max-w-[1600px] mx-auto space-y-6",
            children: [
                t2,
                t3,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/dashboard/page.jsx",
            lineNumber: 157,
            columnNumber: 10
        }, this);
        $[31] = t2;
        $[32] = t3;
        $[33] = t7;
        $[34] = t8;
    } else {
        t8 = $[34];
    }
    return t8;
}
_s1(InstitutionDashboard, "15FF0DEqrn63kRYxnLB7TtnD7FY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pages$2f$dashboard$2f$dashboardpage$2f$useDashboardData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDashboardData"]
    ];
});
_c1 = InstitutionDashboard;
var _c, _c1;
__turbopack_context__.k.register(_c, "DashboardHub");
__turbopack_context__.k.register(_c1, "InstitutionDashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_07y8xnv._.js.map