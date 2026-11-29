export type TokenKind =
  | "color"
  | "size"
  | "shadow"
  | "duration"
  | "number"
  | "font"
  | "utility";

export type TokenGroup = {
  id: string;
  layer: "Primitive" | "Semantic" | "Component" | "Bridge";
  title: string;
  description: string;
  kind: TokenKind;
  tokens: string[];
};

export const tokenGroups: TokenGroup[] = [
  {
    id: "p-color",
    layer: "Primitive",
    title: "Skala warna & netral",
    description: "Nilai mentah. Menjadi satu-satunya tempat hex muncul (bersama 3 warna fungsional).",
    kind: "color",
    tokens: [
      "--p-maroon-50", "--p-maroon-100", "--p-maroon-200", "--p-maroon-300",
      "--p-maroon-400", "--p-maroon-500", "--p-maroon-600", "--p-maroon-700",
      "--p-maroon-800", "--p-maroon-900", "--p-ink-900", "--p-ink-700",
      "--p-ink-500", "--p-line", "--p-cream", "--p-white", "--p-footer",
    ],
  },
  {
    id: "p-space",
    layer: "Primitive",
    title: "Spacing (basis 4px)",
    description: "Skala jarak untuk layout dan komponen.",
    kind: "size",
    tokens: [
      "--p-space-1", "--p-space-2", "--p-space-3", "--p-space-4", "--p-space-5",
      "--p-space-6", "--p-space-8", "--p-space-10", "--p-space-12",
      "--p-space-16", "--p-space-20", "--p-space-24", "--p-space-32",
    ],
  },
  {
    id: "p-radius",
    layer: "Primitive",
    title: "Radius",
    description: "8px kontrol, 12px kartu, 16px section, full untuk pill.",
    kind: "size",
    tokens: ["--p-radius-sm", "--p-radius-md", "--p-radius-lg", "--p-radius-full"],
  },
  {
    id: "p-shadow",
    layer: "Primitive",
    title: "Shadow",
    description: "Tiga level kedalaman, diturunkan dari rgba marun repo lama.",
    kind: "shadow",
    tokens: ["--p-shadow-1", "--p-shadow-2", "--p-shadow-3"],
  },
  {
    id: "p-motion",
    layer: "Primitive",
    title: "Motion & z-index",
    description: "150ms micro, 250ms transisi, dan urutan lapisan UI.",
    kind: "duration",
    tokens: [
      "--p-duration-1", "--p-duration-2", "--p-ease",
      "--p-z-nav", "--p-z-overlay", "--p-z-modal", "--p-z-toast",
    ],
  },
  {
    id: "s-color",
    layer: "Semantic",
    title: "Warna semantik",
    description: "Satu-satunya lapis yang boleh ditimpa tema. Danger memakai marun; warning/success hanya untuk feedback.",
    kind: "color",
    tokens: [
      "--s-brand", "--s-brand-strong", "--s-brand-soft", "--s-brand-tint",
      "--s-on-brand", "--s-surface", "--s-surface-subtle", "--s-surface-inverse",
      "--s-ink", "--s-muted", "--s-subtle", "--s-line", "--s-focus",
      "--s-danger", "--s-warning", "--s-success",
    ],
  },
  {
    id: "c-button",
    layer: "Component",
    title: "Token Button",
    description: "Komponen hanya mereferensi token ini, bukan hex.",
    kind: "color",
    tokens: [
      "--c-button-primary-bg", "--c-button-primary-bg-hover", "--c-button-primary-fg",
      "--c-button-secondary-bg", "--c-button-secondary-border", "--c-button-secondary-fg",
      "--c-button-ghost-fg", "--c-button-ghost-bg-hover",
      "--c-button-danger-bg", "--c-button-danger-fg",
    ],
  },
  {
    id: "c-surface",
    layer: "Component",
    title: "Token surface & input",
    description: "Kartu, input, badge, navigasi, tabel, footer, skeleton, fokus.",
    kind: "color",
    tokens: [
      "--c-card-bg", "--c-card-border", "--c-card-shadow", "--c-card-shadow-hover",
      "--c-input-bg", "--c-input-border", "--c-input-border-error",
      "--c-input-ring", "--c-input-placeholder",
      "--c-badge-bg", "--c-badge-fg", "--c-badge-strong-bg",
      "--c-badge-neutral-bg", "--c-badge-neutral-fg",
      "--c-navbar-bg", "--c-sidebar-bg", "--c-sidebar-active-bg", "--c-sidebar-active-fg",
      "--c-table-header-bg", "--c-table-row-border", "--c-table-row-hover-bg",
      "--c-footer-bg", "--c-footer-fg", "--c-skeleton-bg", "--c-overlay-bg",
    ],
  },
  {
    id: "bridge",
    layer: "Bridge",
    title: "Utility hasil @theme inline",
    description: "Adapter ke Tailwind v4, bukan lapis keempat.",
    kind: "utility",
    tokens: [
      "bg-brand", "bg-brand-strong", "bg-brand-soft", "bg-surface",
      "text-ink", "text-muted", "text-subtle", "border-line", "ring-focus",
      "text-danger", "text-warning", "text-success",
      "rounded-control", "rounded-card", "rounded-section",
      "shadow-card", "shadow-card-hover", "ease-brand",
      "font-display", "font-sans", "font-arabic",
    ],
  },
];
