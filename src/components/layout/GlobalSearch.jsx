"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, GraduationCap, UserCog, Users, Layers, CalendarDays, CornerDownLeft, Loader2, LayoutDashboard } from "lucide-react";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { visibleNavItems } from "@/components/layout/Sidebar";

const GROUPS = [
  { key: "students", label: "Students", icon: GraduationCap, href: (r) => `/dashboard/insert?tab=students&q=${encodeURIComponent(r.label)}` },
  { key: "teachers", label: "Teachers", icon: Users, href: (r) => `/dashboard/insert?tab=teachers&q=${encodeURIComponent(r.label)}` },
  { key: "staff", label: "Staff", icon: UserCog, href: (r) => `/dashboard/insert?tab=staff&q=${encodeURIComponent(r.label)}` },
  { key: "classes", label: "Classes", icon: Layers, href: () => "/dashboard/academics" },
  { key: "events", label: "Events", icon: CalendarDays, href: () => "/dashboard/events" },
];

/** Navbar search: jumps to pages and finds real people / classes / events. */
export default function GlobalSearch() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);
  const ticket = useRef(0);

  const term = q.trim();

  // Pages the user can open (also matched by name).
  const pages = useMemo(() => {
    if (term.length < 1) return [];
    const t = term.toLowerCase();
    return visibleNavItems(user)
      .filter((i) => i.label.toLowerCase().includes(t))
      .slice(0, 4)
      .map((i) => ({ id: i.href, label: i.label, sub: "Page", href: i.href, icon: i.icon || LayoutDashboard }));
  }, [term, user]);

  useEffect(() => {
    if (term.length < 2) {
      setResults(null);
      setLoading(false);
      return undefined;
    }
    const id = ++ticket.current;
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await api.globalSearch(term);
        if (id === ticket.current) setResults(res.data);
      } catch {
        if (id === ticket.current) setResults(null);
      } finally {
        if (id === ticket.current) setLoading(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [term]);

  useEffect(() => {
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  // Flat, ordered list for keyboard navigation.
  const flat = useMemo(() => {
    const out = pages.map((p) => ({ ...p, group: "Pages" }));
    if (results) {
      for (const g of GROUPS) {
        for (const r of results[g.key] || []) {
          out.push({ id: `${g.key}-${r.id}`, label: r.label, sub: r.sub, href: g.href(r), icon: g.icon, group: g.label });
        }
      }
    }
    return out;
  }, [pages, results]);

  useEffect(() => setActive(0), [flat.length, term]);

  const go = (item) => {
    setOpen(false);
    setQ("");
    router.push(item.href);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(flat.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter" && flat[active]) {
      e.preventDefault();
      go(flat[active]);
    }
  };

  let lastGroup = null;
  return (
    <div className="relative w-full hidden sm:block" ref={wrapRef}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
      <Input
        type="text"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder="Search students, classes, pages…"
        aria-label="Search"
        className="pl-10 py-2.5 bg-[#f5f6fb] dark:bg-slate-800/60 rounded-xl"
      />
      {loading ? <Loader2 size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 animate-spin text-slate-400" /> : null}

      {open && term.length >= 1 && (
        <div className="absolute left-0 right-0 top-full mt-2 z-30 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg">
          <div className="max-h-96 overflow-y-auto py-1.5">
            {flat.length === 0 && !loading ? (
              <p className="px-4 py-6 text-center text-xs text-slate-400">
                {term.length < 2 ? "Keep typing…" : `No results for “${term}”.`}
              </p>
            ) : null}
            {flat.map((item, i) => {
              const header = item.group !== lastGroup;
              lastGroup = item.group;
              const Icon = item.icon;
              return (
                <React.Fragment key={item.id}>
                  {header ? (
                    <p className="px-4 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{item.group}</p>
                  ) : null}
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(item)}
                    className={`flex w-full items-center gap-3 px-4 py-2 text-left transition-colors ${
                      i === active ? "bg-indigo-50 dark:bg-indigo-500/10" : ""
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500">
                      <Icon size={14} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-800 dark:text-slate-100">{item.label}</span>
                      {item.sub ? <span className="block truncate text-[11px] text-slate-400">{item.sub}</span> : null}
                    </span>
                    {i === active ? <CornerDownLeft size={13} className="text-slate-400" /> : null}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
