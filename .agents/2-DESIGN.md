# Design - Pondasi Design System LDK Al-Fath (apps/web)

Plan revision: 1 (Approved, ACC 2026-11-30)
Primary design skill: design-system / frontend-design (arah "Setia + rapikan" dari audit brand)
Design status: Approved
Approval reference: pengguna menjawab `acc` pada pertanyaan ACC design + scope (2026-11-30)
Spec lengkap: `docs/superpowers/specs/2026-11-30-alfath-design-system-design.md`

Use only when UI decisions need a record. Existing project brand/components take priority. Image references are optional and depend on available tooling and the agreed scope.

## PART A - Design system

### A1. Direction and existing system

Arah disetujui: **"Setia + rapikan"** — identitas LDK Al-Fath Telkom University dipertahankan, dua generasi palet disatukan, tipografi diperbaiki, radius/shadow/spacing disamakan. Sistem existing yang menjadi prioritas: logo kaligrafi `الفتح` perisai merah→marun, hero gradient marun, navbar sticky, kartu `border-l-4`, footer gelap, pola fokus `ring-2 + offset-2`, dan dukungan reduced motion dari `Rayazka/website-alfath`.

Yang dihilangkan: badge kategori warna-warni (`emerald`/`sky`), CDN Tailwind/jQuery/Axios, font default system, placeholder gambar `via.placeholder.com`. Tidak ada SVG logo (hanya 4 PNG) — dicatat sebagai utang teknis.

Konteks pemakai: landing page publik **dan** area terautentikasi (login/register/dashboard CRUD) memakai design system yang sama.

### A2. Tokens

| Role | Token / value | Usage |
| --- | --- | --- |
| Color — brand kanonik | `--s-brand` → `--p-maroon-700` `#9B1C1C` | Aksi utama, eyebrow, border aksen, focus ring |
| Color — brand gelap | `--s-brand-strong` → `#7F1D1D` | Hover, sisi gelap hero gradient |
| Color — brand soft | `--s-brand-soft` → `#FFF7F5`; `--s-brand-tint` → `#FBE4E1` | Surface tint, 3 tingkat badge kategori |
| Color — teks di brand | `--s-on-brand` → `#FFFFFF` | Teks/tombol di atas marun |
| Color — surface | `--s-surface` `#FFFFFF`, `--s-surface-subtle` `#F6F4F0`, `--s-surface-inverse` `#111827` | Kartu, section, footer |
| Color — teks | `--s-ink` `#1F1B1B`, `--s-muted` `#4A4A4A`, `--s-subtle` `#6B6560` | Hierarki teks |
| Color — garis | `--s-line` `#E8E0D8` | Border, divider |
| Color — fungsional (terbatas) | `--s-danger` marun, `--s-warning` `#B45309`, `--s-success` `#15803D` | Hanya feedback validasi/status, bukan dekorasi |
| Typography — display | Fraunces (variable serif), 24/30/36/48/60 | Hero, h1/h2, judul section; tracking `-0.02em` |
| Typography — body/UI | Plus Jakarta Sans, 12/14/16/18/20 | Teks, kontrol, tabel; line-height 1.7 |
| Typography — Arab | Amiri | `الفتح`, nama surah (mewarisi W7) |
| Typography — eyebrow | Plus Jakarta Sans 12px / uppercase / `0.16em` / brand | Label section |
| Spacing | Basis 4px: 4→128 | Layout & komponen |
| Radius | 8px kontrol · 12px kartu · 16px section · full pill | — |
| Depth | `0 1px 2px`, `0 4px 16px rgba(106,15,22,.10)`, `0 10px 28px rgba(163,22,33,.18)` | 3 level shadow |
| Motion | 150ms micro · 250ms transisi · `cubic-bezier(.2,.8,.2,1)` | Dihormati `prefers-reduced-motion` |
| Fokus | `focus-visible` 2px + offset 2px, `--s-focus` | Semua kontrol |

Arsitektur: 3 lapis `--p-*` (primitive) → `--s-*` (semantic) → `--c-*` (component), dengan `@theme inline` sebagai adapter ke utility Tailwind v4. Dark mode hanya menimpa `--s-*`; struktur disiapkan, belum diaktifkan. Aturan keras: tidak ada hex literal di `components/**`.

Approved token baseline/reference: `docs/superpowers/specs/2026-11-30-alfath-design-system-design.md` §3–§5 (revisi 1, ACC 2026-11-30).
Changes to an approved baseline must be documented before instances use them; material direction changes require ACC.

### A3. Components and accessibility

26 primitif: `Container`, `Section`, `Logo`, `Heading`, `Text`, `Eyebrow`, `Link`, `Button`, `IconButton`, `Field`/`Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `FileInput`, `Card`, `Badge`, `Avatar`, `Divider`, `Skeleton`, `EmptyState`, `Alert`/`Toast`, `Pagination`, `Navbar`, `Sidebar`/`Topbar`, `Table`, `Spinner`.

State wajib: default, hover, `focus-visible`, disabled, loading, error, empty. Form: `<label>` terkait, `aria-describedby` (helper/error), `aria-invalid`, pesan inline, `aria-busy` saat loading. Drawer mobile: Escape menutup dan fokus kembali ke pemicu. Tabel: header semantik + `overflow-x-auto`. Kontras target WCAG AA: `--s-on-brand`/`--s-brand` ≥ 4.5:1, `--s-muted`/`--s-surface` ≥ 4.5:1. Reduced motion mematikan transisi/animasi. Accessible name pada seluruh kontrol termasuk `IconButton`.

## PART B - Affected screens and interactions

### B1. `/ds` — Design system showcase
- User goal and content: pengembang memverifikasi seluruh token (swatch + nilai) dan seluruh komponen dalam setiap state. Copy final untuk token bersifat generatif dari `lib/tokens.ts`; tidak ada copy marketing final (itu fase #2).
- Layout/components: `Container` + `Section` + `Heading`/`Eyebrow` untuk tiap grup; `Card` sebagai wadah contoh; `Table` untuk daftar token; seluruh primitif dari Part A.
- Responsive behavior: 375px (1 kolom, drawer), 768px (2 kolom), 1280px (grid penuh, sidebar contoh tampil permanen).
- States: loading (`Skeleton`/`Spinner`), empty (`EmptyState`), error/success (`Alert`/`Toast`), disabled & loading pada `Button`, error pada form.
- Motion: transisi hover/fokus 150–250ms; `prefers-reduced-motion: reduce` menonaktifkannya.
- Image/reference: `apps/web/public/assets/logo-alfath-*.png`; pembanding `assets/progress/w4_1b.png` dari repo referensi (bukan aset generated).
- Verification: `npm run lint`, `npm run typecheck`, `npm run build`, inspeksi browser `/ds` pada 375/768/1280, grep hex literal, cek Tab/`focus-visible`/accessible names/kontras; bukti di `.agents/REVIEW.md`.
- Known differences or unresolved choices: logo masih PNG (SVG belum ada); dark mode baru berupa struktur; belum ada halaman landing page/login/dashboard final; tidak ada git commit (workspace bukan repo).

### B2. `/` — Placeholder shell
- User goal and content: hanya penunjuk ke `/ds` agar root tidak 404; bukan halaman landing page final.
- Layout/components: `Container`, `Heading`, `Link`, `Button`.
- Responsive behavior: 375/768/1280, satu kolom.
- States: None (statis).
- Motion: None.
- Image/reference: `logo-alfath-merah-tagline.png`.
- Verification: build + inspeksi root.
- Known differences or unresolved choices: akan diganti landing page final pada sub-proyek #2; tidak termasuk ACC saat ini sebagai halaman final.
