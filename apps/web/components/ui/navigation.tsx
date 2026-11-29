"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn, focusRing } from "@/lib/cn";

export type NavItem = {
  label: string;
  href: string;
  active?: boolean;
};

type NavbarProps = {
  items: NavItem[];
  brand?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function Navbar({ items, brand, action, className }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--p-z-nav)] border-b border-line bg-[var(--c-navbar-bg)] shadow-card",
        className,
      )}
    >
      <div className="mx-auto flex h-[var(--c-navbar-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">{brand}</div>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 text-sm font-medium md:flex"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "rounded-control px-1 py-1 transition-colors duration-150 ease-brand hover:text-brand",
                item.active ? "font-semibold text-brand" : "text-muted",
                focusRing,
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">{action}</div>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="nav-mobile"
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "rounded-control border border-line px-3 py-2 text-xs font-semibold text-ink md:hidden",
            focusRing,
          )}
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="nav-mobile"
          aria-label="Navigasi mobile"
          className="border-t border-line bg-surface px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={cn(
                    "block rounded-control px-3 py-2 text-sm font-medium",
                    item.active
                      ? "bg-brand-soft font-semibold text-brand"
                      : "text-muted hover:bg-surface-subtle",
                    focusRing,
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {action ? <div className="mt-3">{action}</div> : null}
        </nav>
      ) : null}
    </header>
  );
}

export function Sidebar({
  items,
  className,
}: {
  items: NavItem[];
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "w-56 shrink-0 border-r border-line bg-[var(--c-sidebar-bg)] p-4",
        className,
      )}
    >
      <nav aria-label="Navigasi admin">
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "block rounded-control px-3 py-2.5 text-sm font-semibold transition-colors duration-150 ease-brand",
                  item.active
                    ? "bg-[var(--c-sidebar-active-bg)] text-[var(--c-sidebar-active-fg)]"
                    : "text-muted hover:bg-brand-soft hover:text-brand",
                  focusRing,
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export function Topbar({
  title,
  trailing,
  className,
}: {
  title: string;
  trailing?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-16 items-center justify-between gap-4 border-b border-line bg-surface px-4 sm:px-6",
        className,
      )}
    >
      <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
      {trailing}
    </div>
  );
}
