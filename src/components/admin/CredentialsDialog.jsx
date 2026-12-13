"use client";

import { useState } from "react";
import { Check, Copy, KeyRound } from "lucide-react";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

function CopyRow({ label, value }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 px-3.5 py-2.5">
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
        <p className="font-mono text-sm text-slate-800 dark:text-slate-100 truncate select-all">{value}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-white dark:hover:bg-slate-800 transition-colors"
        aria-label={`Copy ${label}`}
      >
        {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
      </button>
    </div>
  );
}

/** One-time display of freshly issued credentials. */
export default function CredentialsDialog({ open, onClose, title = "Credentials", subtitle, loginId, password, note, emailSent }) {
  return (
    <Modal isOpen={open} onClose={onClose} closeOnOutsideClick={false}>
      <ModalContent maxWidth="max-w-md">
        <ModalHeader>
          <div className="flex items-center gap-3">
            <span className="stat-icon-box stat-icon-violet !h-9 !w-9 !rounded-lg">
              <KeyRound size={17} />
            </span>
            <div>
              <ModalTitle>{title}</ModalTitle>
              {subtitle ? <ModalDescription>{subtitle}</ModalDescription> : null}
            </div>
          </div>
        </ModalHeader>
        <ModalBody>
          {loginId ? <CopyRow label="Login ID" value={loginId} /> : null}
          {password ? <CopyRow label="Temporary password" value={password} /> : null}
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {note || "The user must change this password on first login."}
          </p>
          {emailSent === false ? (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              The e-mail could not be delivered — share these credentials manually.
            </p>
          ) : emailSent ? (
            <p className="text-xs text-emerald-600 dark:text-emerald-400">A copy was e-mailed to the contact address.</p>
          ) : null}
        </ModalBody>
        <ModalFooter>
          <Button onClick={onClose}>Done</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
