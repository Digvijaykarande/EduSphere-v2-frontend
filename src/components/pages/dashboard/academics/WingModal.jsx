"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Plus, X } from "lucide-react";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, ApiError } from "@/lib/api";

const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/**
 * Create / edit a wing (a named group of classes: "Primary", "Senior Wing",
 * "Dept. of Computer Science"…). Classes are picked from the ones that really
 * exist; a class that does not exist yet can also be typed in.
 */
export default function WingModal({ wing, availableClasses = [], onClose, onSaved }) {
  const editing = !!wing;
  const [name, setName] = useState(wing?.name || "");
  const [selected, setSelected] = useState(wing?.gradeClasses || []);
  const [extra, setExtra] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setName(wing?.name || "");
    setSelected(wing?.gradeClasses || []);
  }, [wing]);

  const options = useMemo(() => {
    const seen = new Map();
    for (const c of [...availableClasses, ...selected]) if (!seen.has(c.toLowerCase())) seen.set(c.toLowerCase(), c);
    return [...seen.values()].sort(natural);
  }, [availableClasses, selected]);

  const toggle = (c) => setSelected((s) => (s.some((x) => x.toLowerCase() === c.toLowerCase()) ? s.filter((x) => x.toLowerCase() !== c.toLowerCase()) : [...s, c]));

  const addExtra = () => {
    const v = extra.trim().replace(/\s+/g, " ");
    if (!v) return;
    if (v.length > 20) return setError("Class names can be at most 20 characters.");
    if (!selected.some((x) => x.toLowerCase() === v.toLowerCase())) setSelected((s) => [...s, v]);
    setExtra("");
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Give the wing a name.");
    setBusy(true);
    setError("");
    try {
      const payload = { name: name.trim(), gradeClasses: selected };
      if (editing) await api.updateWing(wing.slug, payload);
      else await api.createWing(payload);
      onSaved();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save the wing.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal isOpen onClose={busy ? undefined : onClose}>
      <ModalContent maxWidth="max-w-md">
        <ModalHeader>
          <ModalTitle>{editing ? "Edit wing" : "Create wing"}</ModalTitle>
          <ModalDescription>
            A wing groups classes together — e.g. Primary, Secondary, or a college department. It is optional.
          </ModalDescription>
        </ModalHeader>
        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <ModalBody className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="wing-name">Wing name</Label>
              <Input id="wing-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Primary Wing" maxLength={60} autoFocus />
            </div>

            <div className="space-y-2">
              <Label>Classes in this wing</Label>
              {options.length === 0 ? (
                <p className="text-xs text-slate-400">No classes yet. Type a class name below, or create classes first.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {options.map((c) => {
                    const on = selected.some((x) => x.toLowerCase() === c.toLowerCase());
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => toggle(c)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                          on ? "bg-primary border-primary text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary"
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="flex gap-2">
                <Input
                  value={extra}
                  onChange={(e) => setExtra(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addExtra();
                    }
                  }}
                  placeholder="Add another class name"
                  maxLength={20}
                />
                <Button type="button" variant="outline" onClick={addExtra} disabled={!extra.trim()}>
                  <Plus size={15} /> Add
                </Button>
              </div>
              <p className="text-[11px] text-slate-400">A class can belong to one wing only — picking it here moves it from its old wing.</p>
            </div>

            {error ? <p className="text-xs font-semibold text-rose-500">{error}</p> : null}
          </ModalBody>
          <ModalFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={busy}>
              <X size={15} /> Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? <Loader2 size={15} className="animate-spin" /> : null}
              {editing ? "Save wing" : "Create wing"}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
