"use client";

import {
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn, focusRing } from "@/lib/cn";

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
};

export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children}
      {hint ? <FieldHint id={`${id}-hint`}>{hint}</FieldHint> : null}
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}

export function Label({
  required,
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"label"> & { required?: boolean }) {
  return (
    <label className={cn("text-sm font-semibold text-ink", className)} {...props}>
      {children}
      {required ? (
        <span aria-hidden="true" className="text-danger">
          {" *"}
        </span>
      ) : null}
    </label>
  );
}

export function FieldHint({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("text-xs text-muted", className)} {...props} />;
}

export function FieldError({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      role="alert"
      className={cn("text-xs font-medium text-danger", className)}
      {...props}
    />
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  const ids = [
    hint ? `${id}-hint` : null,
    error ? `${id}-error` : null,
  ].filter((value): value is string => Boolean(value));
  return ids.length > 0 ? ids.join(" ") : undefined;
}

const controlStyles =
  "w-full rounded-control border border-[var(--c-input-border)] bg-[var(--c-input-bg)] px-3 py-2.5 text-sm text-ink placeholder:text-subtle transition-colors duration-150 ease-brand disabled:cursor-not-allowed disabled:opacity-55";

type BaseFieldProps = {
  label: string;
  hint?: string;
  error?: string;
  id?: string;
  containerClassName?: string;
};

export function Input({
  label,
  hint,
  error,
  id,
  containerClassName,
  className,
  required,
  ...props
}: BaseFieldProps & ComponentPropsWithoutRef<"input">) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={containerClassName}
    >
      <input
        id={fieldId}
        required={required}
        aria-describedby={describedBy(fieldId, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cn(
          controlStyles,
          error && "border-[var(--c-input-border-error)]",
          focusRing,
          className,
        )}
        {...props}
      />
    </Field>
  );
}

export function Textarea({
  label,
  hint,
  error,
  id,
  containerClassName,
  className,
  required,
  ...props
}: BaseFieldProps & ComponentPropsWithoutRef<"textarea">) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={containerClassName}
    >
      <textarea
        id={fieldId}
        required={required}
        aria-describedby={describedBy(fieldId, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cn(
          controlStyles,
          error && "border-[var(--c-input-border-error)]",
          focusRing,
          className,
        )}
        {...props}
      />
    </Field>
  );
}

export function Select({
  label,
  hint,
  error,
  id,
  containerClassName,
  className,
  required,
  children,
  ...props
}: BaseFieldProps & ComponentPropsWithoutRef<"select">) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={containerClassName}
    >
      <select
        id={fieldId}
        required={required}
        aria-describedby={describedBy(fieldId, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cn(
          controlStyles,
          error && "border-[var(--c-input-border-error)]",
          focusRing,
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </Field>
  );
}

export function Checkbox({
  label,
  hint,
  error,
  id,
  containerClassName,
  className,
  ...props
}: BaseFieldProps & Omit<ComponentPropsWithoutRef<"input">, "type">) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={cn("flex flex-col gap-1", containerClassName)}>
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id={fieldId}
          aria-describedby={describedBy(fieldId, hint, error)}
          aria-invalid={error ? true : undefined}
          className={cn(
            "mt-1 h-4 w-4 shrink-0 accent-[var(--s-brand)]",
            focusRing,
            className,
          )}
          {...props}
        />
        <div className="flex flex-col gap-0.5">
          <Label htmlFor={fieldId}>{label}</Label>
          {hint ? <FieldHint id={`${fieldId}-hint`}>{hint}</FieldHint> : null}
          {error ? (
            <FieldError id={`${fieldId}-error`}>{error}</FieldError>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function FileInput({
  label,
  hint,
  error,
  id,
  containerClassName,
  className,
  required,
  ...props
}: BaseFieldProps & ComponentPropsWithoutRef<"input">) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={containerClassName}
    >
      <input
        type="file"
        id={fieldId}
        required={required}
        aria-describedby={describedBy(fieldId, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cn(
          controlStyles,
          "file:mr-3 file:rounded-control file:border-0 file:bg-brand-soft file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-strong",
          error && "border-[var(--c-input-border-error)]",
          focusRing,
          className,
        )}
        {...props}
      />
    </Field>
  );
}
