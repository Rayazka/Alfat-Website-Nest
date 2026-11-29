import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export function Card({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "rounded-card border border-[var(--c-card-border)] bg-[var(--c-card-bg)] shadow-card",
        className,
      )}
      {...props}
    />
  );
}

const badgeStyles = cva(
  "inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
  {
    variants: {
      tone: {
        soft: "bg-[var(--c-badge-bg)] text-[var(--c-badge-fg)]",
        strong: "bg-[var(--c-badge-strong-bg)] text-brand-strong",
        neutral:
          "bg-[var(--c-badge-neutral-bg)] text-[var(--c-badge-neutral-fg)]",
        success: "bg-brand-soft text-success",
        warning: "bg-brand-soft text-warning",
        danger: "bg-brand-soft text-danger",
      },
    },
    defaultVariants: { tone: "soft" },
  },
);

type BadgeProps = ComponentPropsWithoutRef<"span"> &
  VariantProps<typeof badgeStyles>;

export function Badge({ tone, className, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeStyles({ tone }), className)} {...props} />
  );
}

export function Avatar({
  initials,
  label,
  className,
}: {
  initials: string;
  label?: string;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={label ?? `Avatar ${initials}`}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--c-sidebar-active-bg)] text-sm font-bold text-[var(--c-sidebar-active-fg)]",
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function Divider({
  className,
  ...props
}: ComponentPropsWithoutRef<"hr">) {
  return (
    <hr
      className={cn(
        "border-0 border-t border-[var(--c-table-row-border)]",
        className,
      )}
      {...props}
    />
  );
}
