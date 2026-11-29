import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("animate-spin", className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.25"
      />
      <path
        d="M12 3a9 9 0 0 1 9 9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Skeleton({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-control bg-[var(--c-skeleton-bg)]",
        className,
      )}
      {...props}
    />
  );
}

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 rounded-card border border-dashed border-line bg-surface px-6 py-10 text-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-lg font-bold text-brand"
      >
        —
      </div>
      <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
      {description ? (
        <p className="max-w-sm text-sm text-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

const alertStyles = cva("rounded-control border px-4 py-3 text-sm", {
  variants: {
    tone: {
      info: "border-line bg-surface-subtle text-ink",
      success: "border-[var(--s-success)] bg-brand-soft text-[var(--s-success)]",
      warning: "border-[var(--s-warning)] bg-brand-soft text-[var(--s-warning)]",
      danger: "border-[var(--s-danger)] bg-brand-soft text-[var(--s-danger)]",
    },
  },
  defaultVariants: { tone: "info" },
});

type Tone = NonNullable<VariantProps<typeof alertStyles>["tone"]>;

type AlertProps = {
  title: string;
  description?: string;
  tone?: Tone;
  className?: string;
};

export function Alert({
  title,
  description,
  tone,
  className,
}: AlertProps) {
  return (
    <div role="alert" className={cn(alertStyles({ tone }), className)}>
      <p className="font-semibold">{title}</p>
      {description ? <p className="mt-1 opacity-90">{description}</p> : null}
    </div>
  );
}

type ToastProps = AlertProps;

export function Toast({
  title,
  description,
  tone,
  className,
}: ToastProps) {
  return (
    <div
      role="status"
      className={cn(alertStyles({ tone }), "shadow-card", className)}
    >
      <p className="font-semibold">{title}</p>
      {description ? <p className="mt-1 opacity-90">{description}</p> : null}
    </div>
  );
}
