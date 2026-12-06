"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, GraduationCap, School, Sparkles, UserRound, Zap } from "lucide-react";

const DEMO_ACCOUNTS = [
  {
    key: "student",
    label: "Student",
    icon: GraduationCap,
    email: "digvijay.karande.826f50ac@edusphere.app",
    password: "nRjeNHBuztNA",
  },
  {
    key: "teacher",
    label: "Teacher",
    icon: UserRound,
    email: "siddheshraje.mulik.64445b42@edusphere.app",
    password: "HTYffv@Y&7kg",
  },
  {
    key: "principal",
    label: "Principal",
    icon: School,
    email: "admin.imed@punecollege.com",
    password: "AdminPassword123!",
  },
];

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const el = document.createElement("textarea");
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(el);
      return ok;
    } catch {
      return false;
    }
  }
}

function CredentialRow({ label, value, copied, onCopy }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
          {label}
        </p>
        <p
          title={value}
          className="mt-0.5 break-all font-mono text-[11.5px] leading-snug text-slate-100 sm:text-xs"
        >
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
        className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition ${
          copied
            ? "bg-emerald-500/15 text-emerald-300"
            : "text-slate-400 hover:bg-white/10 hover:text-white"
        }`}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
}

export default function DemoCredentials({ onFill }) {
  const [active, setActive] = useState("student");
  const [copied, setCopied] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const account = DEMO_ACCOUNTS.find((a) => a.key === active);

  const handleCopy = async (field) => {
    const ok = await copyText(account[field]);
    if (!ok) return;
    setCopied(field);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  };

  return (
    <section
      aria-label="Demo accounts"
      className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-xl backdrop-blur-md sm:p-5 lg:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold ring-1 ring-gold/20">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">Try the live demo</p>
            <p className="text-[11px] text-slate-400">Pick a role and sign in</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onFill(account)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-primary/90 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-primary"
        >
          <Zap className="h-3 w-3" />
          Auto-fill
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Demo role"
        className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-black/20 p-1 ring-1 ring-white/10"
      >
        {DEMO_ACCOUNTS.map(({ key, label, icon: Icon }) => {
          const on = key === active;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setActive(key);
                setCopied(null);
              }}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-1.5 py-2 text-[11px] font-semibold transition sm:text-xs ${
                on
                  ? "bg-white/15 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="hidden h-3.5 w-3.5 min-[380px]:block" />
              {label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-3 space-y-2">
        <CredentialRow
          label="Login ID"
          value={account.email}
          copied={copied === "email"}
          onCopy={() => handleCopy("email")}
        />
        <CredentialRow
          label="Password"
          value={account.password}
          copied={copied === "password"}
          onCopy={() => handleCopy("password")}
        />
      </div>
    </section>
  );
}