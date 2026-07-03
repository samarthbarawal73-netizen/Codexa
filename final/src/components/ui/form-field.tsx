"use client";

import { useId } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  /** Render prop so FormField can wrap Input, Textarea, or Select identically. */
  children: (fieldProps: { id: string; invalid: boolean; "aria-describedby"?: string }) => React.ReactNode;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

/**
 * The single wrapper every form field in Codexa is built with: label,
 * control, helper text, and error message, wired together with matching
 * ids for accessibility. A contact form, a newsletter signup, and a
 * multi-step application flow all compose from this one component
 * instead of re-deriving the label/error/aria plumbing each time.
 *
 * Usage:
 *   <FormField label="Work email" error={errors.email}>
 *     {(field) => <Input type="email" placeholder="you@company.com" {...field} />}
 *   </FormField>
 */
export function FormField({
  label,
  children,
  description,
  error,
  required,
  className,
}: FormFieldProps) {
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id}>
        {label}
        {required ? <span className="ml-0.5 text-accent">*</span> : null}
      </Label>

      {children({ id, invalid: Boolean(error), "aria-describedby": describedBy })}

      {description && !error ? (
        <p id={descriptionId} className="text-xs text-muted-foreground">
          {description}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
