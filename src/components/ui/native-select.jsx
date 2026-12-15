"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const EMPTY = "__empty__"; // Base UI items need a non-empty value

function textOf(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return textOf(node.props?.children);
}

function parseOptions(children, out = []) {
  React.Children.forEach(children, (c) => {
    if (!React.isValidElement(c)) return;
    if (c.type === "option") {
      out.push({
        value: String(c.props.value ?? textOf(c.props.children)),
        label: c.props.children,
        disabled: !!c.props.disabled,
      });
    } else if (c.props?.children) {
      parseOptions(c.props.children, out); // <optgroup> / fragments
    }
  });
  return out;
}

/**
 * Drop-in replacement for a native <select>: same API (value, onChange(e),
 * <option> children) but rendered with the shadcn Select, so every dropdown in
 * the app looks and behaves the same. Prefer <Select> directly in new code.
 */
const NativeSelect = React.forwardRef(function NativeSelect(
  { value, defaultValue, onChange, children, className, disabled, id, name, placeholder, ...rest },
  ref
) {
  const options = parseOptions(children);
  const toInternal = (v) => (v === "" || v == null ? EMPTY : String(v));
  const items = options.map((o) => ({ value: toInternal(o.value), label: o.label }));
  const hasEmptyOption = options.some((o) => o.value === "");

  const handle = (v) => {
    const real = v === EMPTY ? "" : v;
    onChange?.({ target: { value: real, name, id }, currentTarget: { value: real } });
  };

  const controlled = value !== undefined;
  return (
    <Select
      items={items}
      {...(controlled ? { value: toInternal(value) } : { defaultValue: defaultValue !== undefined ? toInternal(defaultValue) : undefined })}
      onValueChange={handle}
      disabled={disabled}
      name={name}
    >
      <SelectTrigger
        ref={ref}
        id={id}
        className={cn("h-9 w-full", className)}
        aria-label={rest["aria-label"]}
      >
        <SelectValue placeholder={placeholder || (hasEmptyOption ? undefined : "Select…")} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={toInternal(o.value)} disabled={o.disabled}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
});

export { NativeSelect };
