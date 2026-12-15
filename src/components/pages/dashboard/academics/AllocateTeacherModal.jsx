"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, UserPlus, BookOpen, Crown, HeartHandshake, Users2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SubjectPicker from "../AddTeacher/SubjectPicker";

export const ROLE_META = {
  SUBJECT_TEACHER: { label: "Subject teacher", icon: BookOpen, hint: "Teaches one or more subjects to this class." },
  CLASS_TEACHER: { label: "Class teacher", icon: Crown, hint: "In-charge of the class: attendance, leave, parents. One per section." },
  MENTOR: { label: "Mentor", icon: HeartHandshake, hint: "Guides students of this class (no subject needed)." },
  CO_TEACHER: { label: "Co-teacher", icon: Users2, hint: "Assists another teacher in the classroom." },
};
const TEACHING = ["SUBJECT_TEACHER", "CO_TEACHER"];

const sectionLabel = (s) => `${s.gradeClass} - ${s.section}`;

export default function AllocateTeacherModal({ onClose, onAllocate }) {
  const [teachers, setTeachers] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [teacherId, setTeacherId] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [roles, setRoles] = useState(["SUBJECT_TEACHER"]);
  const [subjects, setSubjects] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    Promise.all([api.getAllTeachers(), api.getAllSections()])
      .then(([t, s]) => {
        if (cancelled) return;
        setTeachers(t);
        setSections([...s].sort((a, b) => sectionLabel(a).localeCompare(sectionLabel(b), undefined, { numeric: true, sensitivity: "base" })));
      })
      .catch((err) => !cancelled && setError(err instanceof ApiError ? err.message : "Failed to load teachers and classes."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const section = useMemo(() => sections.find((s) => s._id === sectionId), [sections, sectionId]);
  const needsSubjects = roles.some((r) => TEACHING.includes(r));
  const currentClassTeacher = section?.classTeacherId && typeof section.classTeacherId === "object"
    ? `${section.classTeacherId.firstName || ""} ${section.classTeacherId.lastName || ""}`.trim()
    : "";

  const toggleRole = (r) => setRoles((cur) => (cur.includes(r) ? cur.filter((x) => x !== r) : [...cur, r]));

  const submit = async (e) => {
    e.preventDefault();
    if (!teacherId) return setError("Select a teacher.");
    if (!sectionId) return setError("Select a class and section.");
    if (roles.length === 0) return setError("Choose at least one role.");
    if (needsSubjects && subjects.length === 0) return setError("Pick at least one subject for a teaching role.");

    setSubmitting(true);
    setError("");
    try {
      await api.createAssignment({
        teacherId,
        sectionId,
        roles,
        subjects: needsSubjects ? subjects : [],
      });
      onAllocate();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to allocate teacher.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen onClose={submitting ? undefined : onClose}>
      <ModalContent maxWidth="max-w-lg">
        <ModalHeader>
          <ModalTitle>Allocate teacher to class</ModalTitle>
          <ModalDescription>Choose who teaches, mentors or leads a class. A teacher can hold several roles in one class.</ModalDescription>
        </ModalHeader>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <ModalBody className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Teacher</Label>
                <Select value={teacherId || undefined} onValueChange={setTeacherId} disabled={loading || teachers.length === 0}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue placeholder={loading ? "Loading…" : teachers.length === 0 ? "No teachers yet" : "Select teacher"} />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((t) => (
                      <SelectItem key={t._id} value={t._id}>
                        {t.firstName} {t.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>Class &amp; section</Label>
                <Select value={sectionId || undefined} onValueChange={setSectionId} disabled={loading || sections.length === 0}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue placeholder={loading ? "Loading…" : sections.length === 0 ? "Create a class first" : "Select class"} />
                  </SelectTrigger>
                  <SelectContent>
                    {sections.map((s) => (
                      <SelectItem key={s._id} value={s._id}>
                        {sectionLabel(s)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Role in this class</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(ROLE_META).map(([key, meta]) => {
                  const on = roles.includes(key);
                  const Icon = meta.icon;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleRole(key)}
                      aria-pressed={on}
                      className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                        on ? "border-primary bg-primary/5" : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${on ? "bg-primary text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                        <Icon size={14} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">{meta.label}</span>
                        <span className="block text-[11px] leading-snug text-slate-500 dark:text-slate-400">{meta.hint}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              {roles.includes("CLASS_TEACHER") && section ? (
                <p className="rounded-lg bg-amber-50 dark:bg-amber-500/10 px-3 py-2 text-[11px] text-amber-700 dark:text-amber-300">
                  {currentClassTeacher
                    ? `${currentClassTeacher} is the current class teacher of ${sectionLabel(section)}. They will be replaced.`
                    : `This teacher becomes the class teacher of ${sectionLabel(section)}.`}
                </p>
              ) : null}
            </div>

            {needsSubjects ? <SubjectPicker value={subjects} onChange={setSubjects} label="Subjects they teach in this class" /> : null}

            {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
          </ModalBody>

          <ModalFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || loading}>
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
              Allocate
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
