"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import PermissionPicker from "./PermissionPicker";

/** Change the extra authorities of an existing teacher / staff member. */
export default function PermissionsModal({ target, onClose, onSaved }) {
  const [value, setValue] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (target) {
      setValue(target.permissions || []);
      setError(null);
      setBusy(false);
    }
  }, [target]);

  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      await api.setAccountPermissions(target.kind, target.slug, value);
      onSaved?.();
      onClose();
    } catch (e) {
      setError(e?.message || "Could not save permissions");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal isOpen={!!target} onClose={busy ? undefined : onClose}>
      <ModalContent maxWidth="max-w-lg">
        <ModalHeader>
          <ModalTitle>Extra authorities</ModalTitle>
          <ModalDescription>{target?.name}</ModalDescription>
        </ModalHeader>
        <ModalBody>
          <PermissionPicker value={value} onChange={setValue} />
          {error ? <p className="text-xs text-rose-600">{error}</p> : null}
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={onClose} disabled={busy}>Cancel</Button>
          <Button onClick={save} disabled={busy}>
            {busy ? <Loader2 size={15} className="animate-spin" /> : null} Save
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
