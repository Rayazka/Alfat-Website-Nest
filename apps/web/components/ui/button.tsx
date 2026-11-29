import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn, focusRing, onBrandFocusRing } from "@/lib/cn";
import { Spinner } from "./feedback";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-semibold transition-colors duration-150 ease-brand disabled:cursor-not-allowed disabled:opacity-55",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--c-button-primary-bg)] text-[var(--c-button-primary-fg)] hover:bg-[var(--c-button-primary-bg-hover)]",
        secondary:
          "border border-[var(--c-button-secondary-border)] bg-[var(--c-button-secondary-bg)] text-[var(--c-button-secondary-fg)] hover:bg-brand-soft",
        ghost:
          "bg-transparent text-[var(--c-button-ghost-fg)] hover:bg-[var(--c-button-ghost-bg-hover)]",
        danger:
          "bg-[var(--c-button-danger-bg)] text-[var(--c-button-danger-fg)] hover:bg-brand-strong",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof buttonStyles> & { loading?: boolean };

export function Button({
  variant,
  size,
  loading = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const activeVariant = variant ?? "primary";
  const ring =
    activeVariant === "primary" || activeVariant === "danger"
      ? onBrandFocusRing
      : focusRing;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonStyles({ variant, size }), ring, className)}
      {...props}
    >
      {loading ? <Spinner className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}

const iconButtonStyles = cva(
  "inline-flex shrink-0 items-center justify-center rounded-control font-semibold transition-colors duration-150 ease-brand disabled:cursor-not-allowed disabled:opacity-55",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--c-button-primary-bg)] text-[var(--c-button-primary-fg)] hover:bg-[var(--c-button-primary-bg-hover)]",
        secondary:
          "border border-[var(--c-button-secondary-border)] bg-[var(--c-button-secondary-bg)] text-[var(--c-button-secondary-fg)] hover:bg-brand-soft",
        ghost:
          "bg-transparent text-[var(--c-button-ghost-fg)] hover:bg-[var(--c-button-ghost-bg-hover)]",
      },
      size: {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
);

type IconButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "children"
> &
  VariantProps<typeof iconButtonStyles> & {
    label: string;
    children: ReactNode;
  };

export function IconButton({
  label,
  children,
  variant,
  size,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  const activeVariant = variant ?? "ghost";
  const ring = activeVariant === "primary" ? onBrandFocusRing : focusRing;

  return (
    <button
      type={type}
      aria-label={label}
      className={cn(iconButtonStyles({ variant, size }), ring, className)}
      {...props}
    >
      {children}
    </button>
  );
}
