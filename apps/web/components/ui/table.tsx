"use client";

import type { ComponentPropsWithoutRef } from "react";
import { cn, focusRing } from "@/lib/cn";

export function Table({
  caption,
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"table"> & { caption?: string }) {
  return (
    <div className="w-full overflow-x-auto rounded-card border border-line">
      <table
        className={cn("w-full border-collapse text-left text-sm", className)}
        {...props}
      >
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        {children}
      </table>
    </div>
  );
}

const pageButton =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-control border border-line px-3 text-xs font-semibold text-ink transition-colors duration-150 ease-brand hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-45";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  className?: string;
};

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
        className={cn(pageButton, focusRing)}
      >
        Sebelumnya
      </button>
      {pages.map((item) => (
        <button
          key={item}
          type="button"
          aria-current={item === page ? "page" : undefined}
          onClick={() => onPageChange?.(item)}
          className={cn(
            pageButton,
            item === page &&
              "border-[var(--c-sidebar-active-bg)] bg-[var(--c-sidebar-active-bg)] text-[var(--c-sidebar-active-fg)] hover:bg-[var(--c-sidebar-active-bg)]",
            focusRing,
          )}
        >
          {item}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange?.(page + 1)}
        className={cn(pageButton, focusRing)}
      >
        Berikutnya
      </button>
    </nav>
  );
}
