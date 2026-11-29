import { cva, type VariantProps } from "class-variance-authority";
import NextLink from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn, focusRing } from "@/lib/cn";

const headingStyles = cva("font-display font-bold text-ink", {
  variants: {
    level: {
      1: "text-4xl md:text-5xl",
      2: "text-3xl",
      3: "text-2xl",
      4: "text-xl",
    },
  },
  defaultVariants: { level: 2 },
});

type HeadingProps = ComponentPropsWithoutRef<"h1"> &
  VariantProps<typeof headingStyles>;

export function Heading({ level, className, ...props }: HeadingProps) {
  const Tag = `h${level ?? 2}` as "h1" | "h2" | "h3" | "h4";
  return (
    <Tag className={cn(headingStyles({ level }), className)} {...props} />
  );
}

const textStyles = cva("", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
    },
    tone: {
      default: "text-ink",
      muted: "text-muted",
      subtle: "text-subtle",
      brand: "text-brand",
    },
  },
  defaultVariants: { size: "base", tone: "default" },
});

type TextProps = ComponentPropsWithoutRef<"p"> &
  VariantProps<typeof textStyles>;

export function Text({ size, tone, className, ...props }: TextProps) {
  return <p className={cn(textStyles({ size, tone }), className)} {...props} />;
}

export function Eyebrow({
  className,
  ...props
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "text-xs font-bold uppercase tracking-[0.16em] text-brand",
        className,
      )}
      {...props}
    />
  );
}

type LinkProps = ComponentPropsWithoutRef<typeof NextLink>;

export function Link({ className, ...props }: LinkProps) {
  return (
    <NextLink
      className={cn(
        "font-semibold text-brand underline-offset-4 hover:text-brand-strong hover:underline",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}
