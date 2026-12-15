"use client";

import { useState, useEffect } from "react";
import { Plus, Loader2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import GradeSectionFields from "./GradeSectionFields";
import SubjectPicker from "../AddTeacher/SubjectPicker";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const NO_WING = "__none__";

export default function CreateClassModal({ onClose, onCreate }) {
  const [classNumber, setClassNumber] = useState("");
  const [section, setSection] = useState("");
  const [existingSections, setExistingSections] = useState([]);
  const [wings, setWings] = useState([]);
  const [wingSlug, setWingSlug] = useState(NO_WING);
  const [room, setRoom] = useState("");
  const [seats, setSeats] = useState("");
  const [subjects, setSubjects] = useState([]);

  const [teachers, setTeachers] = useState([]);
  const [classTeacherId, setClassTeacherId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    Promise.all([api.getAllTeachers(), api.getAllSections().catch(() => []), api.getWings().catch(() => ({ data: { wings: [] } }))])
      .then(([list, secs, wingRes]) => {
        if (cancelled) return;
        setTeachers(list);
        setExistingSections(secs);
        setWings(wingRes.data?.wings || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof ApiError ? err.message : "Failed to load teachers.");
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  // When the chosen class already sits in a wing, pre-select that wing.
  useEffect(() => {
    if (!classNumber) return;
    const w = wings.find((x) => (x.gradeClasses || []).some((g) => g.toLowerCase() === classNumber.toLowerCase()));
    if (w) setWingSlug(w.slug);
  }, [classNumber, wings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!classNumber) return setError("Enter or choose a class.");
    if (!section) return setError("Choose a section.");
    if (!classTeacherId) {
      return setError(teachers.length === 0 ? "No teachers yet — add a teacher from the Insert page first." : "Select a class teacher.");
    }

    setSubmitting(true);
    setError("");
    try {
      const res = await api.createSection({
        gradeClass: classNumber,
        section: `Section ${section}`,
        classTeacherId,
        room: room.trim() || undefined,
        seatCapacity: seats ? Number(seats) : undefined,
        subjects,
      });
      // Put the class into the chosen wing (a class belongs to one wing).
      if (wingSlug !== NO_WING) {
        const wing = wings.find((w) => w.slug === wingSlug);
        const has = (wing?.gradeClasses || []).some((g) => g.toLowerCase() === classNumber.toLowerCase());
        if (wing && !has) {
          await api.updateWing(wing.slug, { gradeClasses: [...(wing.gradeClasses || []), classNumber] });
        }
      }
      onCreate(res.data?.section);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to create class section.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={submitting ? undefined : onClose}>
      <ModalContent maxWidth="max-w-lg">
        <ModalHeader>
          <ModalTitle>New class section</ModalTitle>
          <ModalDescription>Create a class (or add another section to an existing one).</ModalDescription>
        </ModalHeader>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <ModalBody className="space-y-5">
            <GradeSectionFields
              grade={classNumber}
              section={section}
              onGradeChange={setClassNumber}
              onSectionChange={setSection}
              existingSections={existingSections}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Class teacher</Label>
                <Select value={classTeacherId || undefined} onValueChange={setClassTeacherId} disabled={loading || teachers.length === 0}>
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
                <Label>Wing <span className="font-normal text-slate-400">(optional)</span></Label>
                <Select value={wingSlug} onValueChange={setWingSlug}>
                  <SelectTrigger className="w-full h-9">
                    <SelectValue placeholder="No wing" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={NO_WING}>No wing</SelectItem>
                    {wings.map((w) => (
                      <SelectItem key={w.slug} value={w.slug}>{w.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cls-room">Room <span className="font-normal text-slate-400">(optional)</span></Label>
                <Input id="cls-room" value={room} onChange={(e) => setRoom(e.target.value)} maxLength={30} placeholder="e.g. Room 204, Lab A" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cls-seats">Seat capacity <span className="font-normal text-slate-400">(optional)</span></Label>
                <Input id="cls-seats" type="number" min="1" value={seats} onChange={(e) => setSeats(e.target.value)} placeholder="e.g. 40" />
              </div>
            </div>

            <SubjectPicker value={subjects} onChange={setSubjects} label="Subjects taught in this class" />

            {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
          </ModalBody>

          <ModalFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || loading}>
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              <span>Create section</span>
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
