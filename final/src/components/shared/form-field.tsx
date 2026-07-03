import { cloneElement, isValidElement } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  helperText?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

/**
 * Composes Label + a single form control (Input/Textarea/Select/etc.) +
 * helper or error text into one consistent block, and wires the
 * accessibility plumbing (id, aria-invalid, aria-describedby) onto that
 * control automatically. Every form on the site should build fields with
 * this rather than hand-arranging Label/Input pairs.
 *
 * Usage:
 *   <FormField label="Work email" htmlFor="email" error={errors.email}>
 *     <Input type="email" />
 *   </FormField>
 */
export function FormField({
  label,
  htmlFor,
  children,
  helperText,
  error,
  required,
  className,
}: FormFieldProps) {
  const describedBy = error ? `${htmlFor}-error` : helperText ? `${htmlFor}-helper` : undefined;

  const control = isValidElement(children)
    ? cloneElement(children as React.ReactElement<Record<string, unknown>>, {
        id: htmlFor,
        "aria-invalid": Boolean(error) || undefined,
        "aria-describedby": describedBy,
      })
    : children;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={htmlFor}>
        {label}
        {required ? <span className="ml-0.5 text-accent">*</span> : null}
      </Label>
      {control}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${htmlFor}-helper`} className="text-xs text-muted-foreground">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
