"use client";

import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import Field from "./Field";
import { PLAN_LABELS } from "./constants";

/** Plan / expiry / limits editor. value: { plan, validUntil, maxStudents, maxTeachers } */
export default function SubscriptionFields({ value, onChange, plans }) {
  const set = (patch) => onChange({ ...value, ...patch });
  const planList = plans?.length ? plans : Object.keys(PLAN_LABELS);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field label="Plan">
        <NativeSelect value={value.plan || "TRIAL"} onChange={(e) => set({ plan: e.target.value })}>
          {planList.map((p) => (
            <option key={p} value={p}>
              {PLAN_LABELS[p] || p}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field label="Valid until" hint="Leave empty for no expiry.">
        <Input type="date" value={value.validUntil || ""} onChange={(e) => set({ validUntil: e.target.value })} />
      </Field>
      <Field label="Max students" hint="0 = unlimited">
        <Input type="number" min={0} value={value.maxStudents ?? 0} onChange={(e) => set({ maxStudents: e.target.value })} />
      </Field>
      <Field label="Max teachers" hint="0 = unlimited">
        <Input type="number" min={0} value={value.maxTeachers ?? 0} onChange={(e) => set({ maxTeachers: e.target.value })} />
      </Field>
    </div>
  );
}
