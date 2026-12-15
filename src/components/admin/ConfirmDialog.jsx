"use client";

import { useEffect, useState } from "react";
import { Loader2, AlertTriangle } from "lucide-react";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Confirmation prompt. Pass `requireText` to force the user to type a value
 * (e.g. the school code) before a destructive action is enabled.
 */
export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  destructive = false,
  requireText,
  requireLabel,
  children,
}) {
  const [busy, setBusy] = useState(false);
  const [typed, setTyped] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open) {
      setTyped("");
      setError(null);
      setBusy(false);
    }
  }, [open]);

  const canConfirm = !requireText || typed.trim().toLowerCase() === String(requireText).toLowerCase();

  const run = async () => {
    // The dialog stays mounted while it animates out; ignore clicks then, so
    // callers never run with their (already cleared) target state.
    if (!open || busy) return;
    setBusy(true);
    setError(null);
    try {
      await onConfirm?.(typed.trim());
      onClose?.();
    } catch (e) {
      setError(e?.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal isOpen={open} onClose={busy ? undefined : onClose}>
      <ModalContent maxWidth="max-w-md">
        <ModalHeader>
          <div className="flex items-center gap-3">
            {destructive ? (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600">
                <AlertTriangle size={18} />
              </span>
            ) : null}
            <div>
              <ModalTitle>{title}</ModalTitle>
              {description ? <ModalDescription>{description}</ModalDescription> : null}
            </div>
          </div>
        </ModalHeader>
        <ModalBody>
          {children}
          {requireText ? (
            <div className="space-y-1.5">
              <p className="text-xs text-slate-500">
                {requireLabel || "Type"} <b className="font-mono text-slate-800 dark:text-slate-100">{requireText}</b> to confirm.
              </p>
              <Input value={typed} onChange={(e) => setTyped(e.target.value)} autoFocus />
            </div>
          ) : null}
          {error ? <p className="text-xs text-rose-600">{error}</p> : null}
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button
            variant={destructive ? "destructive" : "default"}
            onClick={run}
            disabled={busy || !canConfirm}
          >
            {busy ? <Loader2 size={15} className="animate-spin" /> : null}
            {confirmLabel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
