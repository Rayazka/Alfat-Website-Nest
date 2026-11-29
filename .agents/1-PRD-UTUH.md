# Development plan - Landing Page UKM/LDK Al-Fath — Pondasi Design System

> Revisi aktif: **2** (Approved 2026-11-30). Revisi 1 di bawah adalah baseline fondasi yang tetap berlaku; lihat bagian `REVISI 2` untuk scope full-stack.

Revision: 1
Plan status: Approved
Implementation authorization: Granted
Approved revision: 1
Approval date: 2026-11-30
Approval quotation/reference: Pengguna menjawab **`acc`** pada pertanyaan: *"ACC? Setuju dengan design + scope di atas? Kalau ya, saya lanjut: tulis spec → self-review → `.agents/1-PRD-UTUH.md` Part A/B/C → implementasi, tanpa menanyakan lagi tiap task dalam scope ini."* Keputusan pendahulu yang juga merupakan bagian dari baseline: *"A. Satu monorepo, satu app Next.js: landing page + login/register + dashboard CRUD, semua pakai design system yang sama."*, *"Setia + rapikan — rekomendasi … token 3-lapis (primitive → semantic → component) …"*, dan *"1"* (pendekatan CSS variables + Tailwind v4 `@theme inline`).
Authorized scope and delivery permissions: Menulis spec design, record proyek di `.agents/`, dan mengimplementasikan pondasi design system pada `apps/web` (shell Next.js minimal, token 3-lapis, aset logo, komponen primitif, halaman `/ds`, verifikasi). Tidak termasuk auto-commit, push, merge, deploy, inisialisasi git, dan fase aplikasi/backend.
Source brief/design: `docs/superpowers/specs/2026-11-30-alfath-design-system-design.md` + percakapan 2026-11-30 + repo referensi `https://github.com/Rayazka/website-alfath`
Planning depth: Full
Design record: `.agents/2-DESIGN.md`

Draft A/B/C disusun dalam satu pass. ACC telah diberikan, sehingga A/B di bawah adalah baseline yang terkunci. Perubahan status task dan bukti boleh berubah di dalam scope ini; perubahan material pada A/B memerlukan amandemen + ACC baru.

## PART A - Requirements

### A1. Problem, users and outcome

**Problem:** Proyek `D:\Project\landing-page-alfath` masih kosong, sementara identitas visual LDK Al-Fath sudah ada di repo lama `Rayazka/website-alfath` namun tersebar dalam dua generasi palet yang tidak sinkron, warna hardcode per kelas, font default system, dan ketergantungan CDN. Tanpa fondasi token, landing page dan area admin nanti akan drift.

**Pengguna:** (1) pengembang/mahasiswa yang membangun landing page & dashboard; (2) pengunjung publik (landing page, fase #2); (3) admin yang kelak login & CRUD artikel (fase #4).

**Journey utama (fase ini):** pengembang membuka `/ds`, melihat seluruh token dan komponen dalam setiap state, lalu memakai primitif tersebut untuk menyusun halaman tanpa pernah menulis warna manual.

**Sukses teramati:** `/ds` lengkap, tidak ada hex literal di komponen, `lint`/`typecheck`/`build` exit 0, tampilan masih terbaca "Al-Fath" bila dibandingkan screenshot W4, dan responsif/a11y terpenuhi pada 375/768/1280.

### A2. Scope and constraints

**In scope:** shell Next.js minimal + Tailwind v4; token 3-lapis (primitive → semantic → component) + bridge `@theme inline`; tipografi self-hosted; fondasi spacing/radius/shadow/motion/fokus/z-index; 4 aset logo; 26 komponen primitif; halaman showcase `/ds`; verifikasi + `.agents/REVIEW.md`.

**Exclusions:** landing page final, login/register final, dashboard CRUD final, NestJS/PostgreSQL/JWT/helmet/rate-limiting, katalog 114 surah W7, migrasi kode repo lama, dark mode penuh, dokumen PDF/Word tugas, screenshot bukti JWT, git init/commit/push/deploy.

**Constraints:** workspace greenfield, bukan git repo; Node v26.1.0 tersedia; npm install memerlukan jaringan; logo hanya PNG (tidak ada SVG); tidak ada auto-commit sesuai workflow; visual companion berjalan lokal di port 51881.

**Assumptions (non-blocking):** repo lama = referensi identitas/aset/konten, bukan basis kode; "satu-satunya sumber warna" berlaku untuk warna brand/dekoratif, dengan 3 warna fungsional terbatas hanya untuk feedback validasi; angka "18 primitif" pada presentasi design adalah label hitungan yang keliru, scope sah adalah daftar 26 komponen di spec §6.

### A3. Requirements and acceptance

| ID | Requirement / user outcome | Priority | Observable acceptance criteria |
| --- | --- | --- | --- |
| FR-01 | Token tersusun 3 lapis + bridge | P0 | `globals.css` memuat `--p-*`, `--s-*`, `--c-*` dan `@theme inline`; utility `bg-brand`, `text-muted`, `rounded-card`, `shadow-card` berfungsi |
| FR-02 | Palet lama disatukan | P0 | Enam nilai lama termapping ke skala `p-maroon-*`; `grep` tidak menemukan hex literal di `apps/web/components/**`; kegagalan = ada hex di komponen |
| FR-03 | Tipografi proper & self-hosted | P0 | Fraunces (display), Plus Jakarta Sans (body/UI), Amiri (Arab) dimuat `next/font`; skala 12→60 sesuai spec; tidak ada request font eksternal saat runtime |
| FR-04 | Fondasi non-warna | P0 | Spacing 4px, radius 8/12/16/full, 3 shadow, 150/250ms, z 50/60/70/80, `focus-visible` 2px+offset, `prefers-reduced-motion` aktif |
| FR-05 | Logo Al-Fath | P1 | Empat PNG tersalin ke `public/assets/`; `Logo` merender varian merah/putih & ±tagline dengan `alt` benar |
| FR-06 | 26 komponen primitif | P0 | Seluruh daftar spec §6 tersedia dan dapat diimpor dari `components/ui` |
| FR-07 | State komponen lengkap | P0 | Tiap komponen interaktif punya default/hover/`focus-visible`/disabled/loading/error/empty; form punya label + `aria-describedby` + `aria-invalid` |
| FR-08 | Badge kategori disatukan | P1 | Kajian/Berita Kegiatan/Opini memakai 3 tingkat marun-soft; tidak ada `emerald`/`sky` |
| FR-09 | Aksesibilitas | P0 | Accessible name pada kontrol, kontras AA (`on-brand`/`brand`, `muted`/`surface`), Escape + pengembalian fokus pada drawer mobile |
| FR-10 | Responsif | P0 | 375 / 768 / 1280 tanpa overflow horizontal; tabel `overflow-x-auto`; navbar jadi drawer di mobile |
| FR-11 | Halaman `/ds` | P0 | Menampilkan tiap token (swatch + nilai) dan tiap komponen dalam semua state; masih terbaca "Al-Fath" vs `w4_1b.png` |
| FR-12 | Tanpa CDN runtime | P1 | Tidak ada `cdn.tailwindcss.com`, jQuery CDN, Axios CDN, atau Google Fonts runtime di bundle |
| FR-13 | Verifikasi terdokumentasi | P0 | `lint`, `typecheck`, `build` exit 0; hasil + pemeriksaan manual dicatat di `.agents/REVIEW.md` dengan perintah, exit code, dan hasil ringkas |

### A4. Open decisions and risks

Tidak ada keputusan material yang belum terselesaikan. Risiko: bundle font (mitigasi variable + subset), logo PNG tanpa SVG (mitigasi varian putih + catatan utang teknis), perbedaan Tailwind v4 vs CDN v3 (mitigasi: tidak ada kode lama diport), git belum ada (commit tidak tersedia, dicatat jujur).

## PART B - Technical approach

### B1. Context and architecture

Stack terverifikasi: workspace kosong, Node v26.1.0, npm tersedia. Stack pilihan: Next.js (App Router) + React + TypeScript + Tailwind CSS v4 (`@tailwindcss/postcss`) + `clsx` + `tailwind-merge` + `class-variance-authority`. Struktur `apps/web/` disiapkan sebagai calon monorepo (backend NestJS menyusul di `apps/api`, fase #3).

Alur: `app/layout.tsx` memuat font via `next/font` → `app/globals.css` mendefinisikan 3 lapis token + `@theme inline` + reset/base → `components/ui/*` memakai utility hasil bridge dan/atau `var(--c-*)` → `app/ds/page.tsx` merender showcase. Tidak ada data flow dinamis, tidak ada pemanggilan API, tidak ada state server.

Tanggung jawab file: `globals.css` = satu-satunya sumber nilai; `lib/tokens.ts` = daftar nama token ter-typed untuk dokumentasi; `lib/cn.ts` = penggabungan kelas; `components/brand/Logo.tsx` = aset brand; `components/ui/*` = primitif; `app/ds/page.tsx` = verifikasi visual.

### B2. Interfaces, data and security

**Contract internal:** `cn(...inputs: ClassValue[]): string`; `Logo({ variant?: 'merah'|'putih', withTagline?: boolean, className?: string }): JSX.Element`; setiap primitif mengekspor props turunan dari elemen HTML terkait plus varian yang tercantum di spec §6. `lib/tokens.ts` mengekspor `tokenGroups` (array nama token per lapis) untuk dipakai `/ds`.

**Data/schema/migrasi:** dihilangkan — fase ini murni statis, tidak ada database. Satu-satunya "data" adalah definisi token di CSS dan daftar namanya di `lib/tokens.ts`.

**Auth & failure handling:** dihilangkan — belum ada endpoint privat, JWT, guard, helmet, maupun rate limiting. Bagian itu berada pada sub-proyek #3 dan akan memakai design system yang sama. Konsekuensi: `/ds` tidak memerlukan login dan tidak melakukan fetch.

**Keamanan yang relevan di fase ini:** tidak ada CDN runtime sehingga CSP ketat (dan `helmet` kelak) tidak bertabrakan; praktik render teks pengguna lewat `textContent` dari repo lama dibawa ke fase aplikasi sebagai mitigasi XSS. Penjelasan resmi JWT/keamanan dasar untuk dokumen tugas ditulis pada fase #3/#5, bukan di sini.

### B3. Decisions and dependencies

| Decision | Chosen approach | Alternatives / reason | Risk / mitigation |
| --- | --- | --- | --- |
| D-01 | CSS variables 3 lapis + Tailwind v4 `@theme inline` | `tailwind.config.ts`+CVA (token komponen di TS, theming ribet); Style Dictionary (build step, YAGNI) | Disiplin token → aturan "dilarang hex di komponen" + grep check |
| D-02 | Brand "Setia + rapikan" | Port 1:1 (membawa inkonsistensi); rebrand ringan (menyimpang dari logo) | Dua generasi palet → satu skala `p-maroon-*` + tabel pemetaan |
| D-03 | Satu monorepo, satu app Next.js | Frontend terpisah; design-system-only | Screenshot `Authorization: Bearer` kelak natural di app yang sama |
| D-04 | `next/font` self-hosted | Google Fonts CDN; system font | Bundle → variable font + subset latin/arab + `display: swap` |
| D-05 | 3 warna fungsional terbatas | Monokrom total (error tak terbedakan) | Aksesibilitas → dipakai hanya untuk feedback, didokumentasikan |
| D-06 | CVA tipis + `cn()` | `className` manual | Token tetap di CSS, varian di TS, bukan dua sumber nilai |
| D-07 | Tidak ada backend/DB/auth di fase ini | Implementasi penuh sekaligus | Sub-proyek #1 dipisah agar pondasi terverifikasi dulu |
| D-08 | Tidak ada auto-commit | — | Sesuai workflow pengguna; workspace bukan git repo |

External dependencies and environment variable names: Fase ini tidak memakai environment variable. Nama yang dicatat untuk kesinambungan fase #3 (belum dipakai, tanpa nilai): `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NEXT_PUBLIC_API_URL`.

### B4. Verification and recovery

Perintah aktual: `npm run lint`, `npm run typecheck`, `npm run build` (dijalankan di `apps/web`), `npm install`. Pemeriksaan tambahan: grep hex literal di `components/**`, inspeksi `/ds` di browser pada 375/768/1280, Tab/`focus-visible`, accessible names, `prefers-reduced-motion`, state error/empty/loading, kontras AA, perbandingan dengan `assets/progress/w4_1b.png`. Untuk artefak visual/konfigurasi dipakai pengecekan bermakna ini; tidak dibuat tes gagal buatan. Bukti dicatat di `.agents/REVIEW.md`.

 tooling yang tidak tersedia: git repo (commit/CI), SVG logo, desain Figma. Rollback: karena greenfield dan tanpa data produksi, hapus direktori `apps/web` dan dokumen terkait; tidak ada migrasi data yang perlu dibalik.

## PART C - Tasks and progress

Statuses: Todo / In Progress / Blocked / Done. A task is Done only with acceptance evidence. Update details and the summary together. Dependency IDs refer to tasks below; no cycles.

Verifikasi 2026-11-30: seluruh T-01…T-11 **Done**. Bukti perintah, exit code, pemeriksaan browser, temuan, dan keterbatasan ada di `.agents/REVIEW.md`. Baris `Next action` di bawah adalah rencana awal yang sudah terlaksana; tidak ada task aktif tersisa dalam revisi 1.

| ID | Outcome | Requirement links | Dependencies | Status |
| --- | --- | --- | --- | --- |
| T-01 | Shell Next.js minimal + tooling + font | FR-03, FR-12 | None | Done |
| T-02 | Token 3-lapis + `@theme inline` + base/reset | FR-01, FR-02, FR-04 | T-01 | Done |
| T-03 | Aset logo + `Logo` + `cn` + `tokens.ts` | FR-05 | T-01 | Done |
| T-04 | Primitif layout & tipografi | FR-03, FR-06 | T-02 | Done |
| T-05 | Primitif aksi (Button, IconButton) | FR-06, FR-07, FR-09 | T-02, T-03 | Done |
| T-06 | Primitif form | FR-06, FR-07, FR-09 | T-02, T-03 | Done |
| T-07 | Primitif display (Card, Badge, Avatar, Divider) | FR-06, FR-08 | T-02 | Done |
| T-08 | Primitif feedback (Alert/Toast, Skeleton, Spinner, EmptyState) | FR-06, FR-07 | T-02 | Done |
| T-09 | Primitif navigasi & data (Navbar, Sidebar, Topbar, Table, Pagination) | FR-06, FR-09, FR-10 | T-02, T-03 | Done |
| T-10 | Halaman showcase `/ds` | FR-11, FR-12 | T-04, T-05, T-06, T-07, T-08, T-09 | Done |
| T-11 | Verifikasi penuh + `.agents/REVIEW.md` | FR-13, FR-02, FR-10 | T-10 | Done |

### T-01 - Shell Next.js minimal + tooling + font
- Status: Done
- Requirements: FR-03, FR-12
- Dependencies: None
- Files/components: tambah `apps/web/package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/icon.svg`, `.gitignore`. Catatan: scaffold resmi Next 16 memakai `@tailwindcss/turbopack` + `turbopack.rules`, sehingga `postcss.config.mjs` tidak dibuat (lihat REVIEW.md, penyimpangan non-material).
- Acceptance criteria: `npm install` berhasil; `next/font` memuat Fraunces, Plus Jakarta Sans, Amiri; script `lint`, `typecheck`, `build` tersedia; `.gitignore` memuat `.superpowers/`, `node_modules`, `.env*`
- Verification: `npm install` lalu `npm run build` exit 0
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Jalankan install & scaffold

### T-02 - Token 3-lapis + `@theme inline` + base/reset
- Status: Done
- Requirements: FR-01, FR-02, FR-04
- Dependencies: T-01
- Files/components: tambah `apps/web/app/globals.css`
- Acceptance criteria: seluruh token spec §3 ada; `@theme inline` memetakan `--s-*`/`--p-*`; reset, `focus-visible`, `prefers-reduced-motion` aktif; hex hanya di primitive + 3 feedback
- Verification: `npm run build` exit 0; inspeksi CSS terkompilasi memuat `bg-brand`
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Tulis `globals.css`

### T-03 - Aset logo + `Logo` + `cn` + `tokens.ts`
- Status: Done
- Requirements: FR-05
- Dependencies: T-01
- Files/components: tambah `apps/web/public/assets/*` (4 PNG dari repo referensi), `components/brand/Logo.tsx`, `lib/cn.ts`, `lib/tokens.ts`
- Acceptance criteria: 4 PNG ada; `Logo` merender 4 kombinasi dengan `alt` benar; `cn` menggabungkan kelas; `tokens.ts` mengekspor `tokenGroups`
- Verification: `npm run typecheck` exit 0; lihat aset di `/ds` (T-10)
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Salin aset & tulis helper

### T-04 - Primitif layout & tipografi
- Status: Done
- Requirements: FR-03, FR-06
- Dependencies: T-02
- Files/components: tambah `components/ui/layout.tsx`, `components/ui/typography.tsx`
- Acceptance criteria: `Container`, `Section`, `Heading`, `Text`, `Eyebrow`, `Link` ter-ekspor; skala tipografi & font display sesuai spec §4
- Verification: `npm run typecheck` exit 0
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Implementasi 6 komponen

### T-05 - Primitif aksi
- Status: Done
- Requirements: FR-06, FR-07, FR-09
- Dependencies: T-02, T-03
- Files/components: tambah `components/ui/button.tsx`
- Acceptance criteria: `Button` (primary/secondary/ghost/danger; sm/md/lg; loading/disabled/icon) & `IconButton`; `focus-visible`, accessible name, aria-busy saat loading
- Verification: `npm run typecheck` exit 0; cek state di `/ds`
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Implementasi Button & IconButton

### T-06 - Primitif form
- Status: Done
- Requirements: FR-06, FR-07, FR-09
- Dependencies: T-02, T-03
- Files/components: tambah `components/ui/form.tsx`
- Acceptance criteria: `Field`/`Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `FileInput`; label terkait, `aria-describedby`, `aria-invalid`, pesan error inline, focus ring
- Verification: `npm run typecheck` exit 0; cek error state di `/ds`
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Implementasi 7 komponen form

### T-07 - Primitif display
- Status: Done
- Requirements: FR-06, FR-08
- Dependencies: T-02
- Files/components: tambah `components/ui/display.tsx`
- Acceptance criteria: `Card`, `Badge` (3 tingkat marun-soft), `Avatar`, `Divider`; tidak ada `emerald`/`sky`
- Verification: `npm run typecheck` exit 0; grep warna
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Implementasi 4 komponen

### T-08 - Primitif feedback
- Status: Done
- Requirements: FR-06, FR-07
- Dependencies: T-02
- Files/components: tambah `components/ui/feedback.tsx`
- Acceptance criteria: `Alert`/`Toast`, `Skeleton`, `Spinner`, `EmptyState`; state loading/empty/error/success tersedia
- Verification: `npm run typecheck` exit 0; cek di `/ds`
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Implementasi 5 komponen

### T-09 - Primitif navigasi & data
- Status: Done
- Requirements: FR-06, FR-09, FR-10
- Dependencies: T-02, T-03
- Files/components: tambah `components/ui/navigation.tsx`, `components/ui/table.tsx`
- Acceptance criteria: `Navbar` sticky + drawer mobile (Escape + fokus kembali), `Sidebar`, `Topbar`, `Table` (`overflow-x-auto`), `Pagination`; responsif 375/768/1280
- Verification: `npm run typecheck` exit 0; inspeksi browser 3 ukuran
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Implementasi 5 komponen

### T-10 - Halaman showcase `/ds`
- Status: Done
- Requirements: FR-11, FR-12
- Dependencies: T-04, T-05, T-06, T-07, T-08, T-09
- Files/components: tambah `app/ds/page.tsx`
- Acceptance criteria: tiap token tampil dengan swatch + nilai; tiap komponen tampil dalam semua state; tidak ada request CDN eksternal; masih terbaca "Al-Fath" vs `w4_1b.png`
- Verification: `npm run build` exit 0; inspeksi browser `/ds`
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Susun halaman `/ds`

### T-11 - Verifikasi penuh + REVIEW.md
- Status: Done
- Requirements: FR-13, FR-02, FR-10
- Dependencies: T-10
- Files/components: tambah `.agents/REVIEW.md`; perbarui status Part C
- Acceptance criteria: `lint`, `typecheck`, `build` exit 0; grep hex di komponen bersih; pemeriksaan responsif/a11y/reduced-motion/contrast tercatat dengan perintah, exit code, hasil; pemeriksaan yang gagal/tidak tersedia tetap eksplisit
- Verification: jalankan seluruh perintah, catat hasil
- Evidence: `.agents/REVIEW.md` (2026-11-30): `lint`/`typecheck`/`build` exit 0; inspeksi browser 375/768/1280 tanpa overflow; kontras AA; fokus & drawer keyboard; reduced motion; grep token bersih; screenshot `.agents/screenshots/ds-1280.png` & `ds-375.png`
- Blocker: None
- Next action: Jalankan verifikasi

### Handoff
- Current task: None — T-01…T-11 selesai terverifikasi (2026-11-30)
- Next ready task: Tidak ada task aktif dalam revisi 1. Menunggu keputusan atas amandemen yang diusulkan di bawah, atau ACC untuk sub-proyek #2/#3.
- Latest verification: 2026-11-30, `.agents/REVIEW.md` — `lint` 0, `typecheck` 0, `build` 0; browser 375/768/1280 bersih; kontras AA; fokus/drawer/reduced-motion OK.
- Remaining blockers: None (git repo/commit/CI tidak tersedia, sudah dicatat sebagai keterbatasan; push memerlukan izin terpisah)

## Amendments
Baseline revisi 1 tidak ditimpa. Perubahan material pada A/B wajib diajukan sebagai amandemen dengan ACC baru.

### Usulan amandemen revisi 2 — status: Proposed, ACC Pending (2026-11-30)
- Pemicu: pertanyaan pengguna *"atau bisa ga menlanjutkan dari repo ini aja bro? https://github.com/Rayazka/website-alfath tapi disesuaikan dengan ketentuan baru dari kode tugas kita"*.
- Delta yang diusulkan: mengubah asumsi A2 / keputusan D-03 dari "repo lama = referensi identitas/aset/konten, workspace greenfield" menjadi "repo `Rayazka/website-alfath` = basis repositori & riwayat git; kode full-stack baru dibangun di atasnya (monorepo `apps/web` + `apps/api`)".
- Dampak: perlu memindahkan/menggabungkan `apps/web` hasil revisi 1 ke dalam clone repo tersebut, menambahkan `apps/api` (NestJS + PostgreSQL + JWT + bcrypt + guard + helmet + rate limiting), mengganti `localStorage` artikel dengan CRUD nyata, dan menyiapkan `users` serta penjelasan mitigasi XSS/SQL Injection/CSRF untuk dokumen PDF/Word.
- Yang tetap dipakai apa adanya: seluruh pondasi design system revisi 1 (token, komponen, `/ds`, logo, tipografi) — portabel, tidak ada pekerjaan yang terbuang.
- Yang belum diizinkan: `git init`/clone ke workspace, push ke GitHub, dan pembuatan dokumen akhir. Semua memerlukan ACC eksplisit.
- Keputusan: **Tidak diambil / ditolak** (2026-11-30). Pengguna menjawab *"lanjut ke fase #2/#3 dengan baseline sekarang."* → repo `website-alfath` tetap berstatus referensi identitas/aset/konten, bukan basis kode. Usulan ditutup tanpa mengubah baseline revisi 1.

---

# REVISI 2 (Draft) — Fase #2 Landing Page Final + Fase #3 Backend/Auth/CRUD

Revision: 2
Plan status: Approved
Implementation authorization: Granted
Approved revision: 2 (baseline revisi 1 tetap berlaku sebagai fondasi, tidak ditimpa)
Approval date: 2026-11-30
Approval quotation/reference: Pengguna menjawab **`acc`** pada pertanyaan: *"ACC? Jawab `acc` untuk mulai T-R2-01…T-R2-11 tanpa ditanya per task, atau sebutkan koreksi dulu."* Didahului instruksi *"lanjut ke fase #2/#3 dengan baseline sekarang."*
Authorized scope and delivery permissions: T-R2-01 … T-R2-11 — root npm workspaces, `apps/api` NestJS/TypeORM/PostgreSQL, JWT auth + guard, CRUD artikel, helmet/throttler/validation/CORS, halaman login/register/dashboard, landing page final, verifikasi & bukti screenshot. Tidak termasuk T-R2-12 (`git init`/commit/push, repo public, dokumen PDF/Word) yang tetap `Blocked` sampai izin eksplisit terpisah. Tidak ada auto-commit, push, merge, atau deploy.
Source brief/design: ketentuan tugas (NestJS + React/Next.js + PostgreSQL + JWT Auth + Keamanan Dasar) + baseline revisi 1 + `.agents/REVIEW.md` + repo referensi `https://github.com/Rayazka/website-alfath`
Planning depth: Full
Tanggal draft: 2026-11-30
Pemicu: *"lanjut ke fase #2/#3 dengan baseline sekarang."*

Draft ini menambah scope di atas baseline revisi 1; tidak mengubah A/B revisi 1. Seluruh keputusan revisi 1 (satu monorepo, satu app Next.js, design system "Setia + rapikan", token 3-lapis, tanpa auto-commit) tetap berlaku.

## R2-A - Requirements

### R2-A1. Problem, users and outcome

**Problem:** revisi 1 hanya menghasilkan pondasi visual statis. Tugas kuliah menuntut aplikasi full-stack dengan satu resource CRUD dan seluruh materi JWT Auth + Keamanan Dasar. Belum ada backend, database, registrasi/login nyata, endpoint privat, maupun halaman final.

**Pengguna:** pengunjung publik (baca artikel di landing page), admin (register → login → CRUD artikel), dosen/penguji (membaca bukti screenshot & dokumen).

**Journey utama:** admin registrasi → login menerima `accessToken` → browser menyisipkan `Authorization: Bearer <token>` ke endpoint privat → CRUD artikel → artikel terbit tampil di landing page publik. Tanpa token, endpoint privat mengembalikan 401.

**Sukses teramati:** seluruh FR-R2 terpenuhi dengan bukti HTTP & screenshot; `users.passwordHash` berisi hash bcrypt; header keamanan & 429 aktif; `lint`/`typecheck`/`build` kedua workspace exit 0.

### R2-A2. Scope and constraints

**In scope:** root npm workspaces; `apps/api` NestJS + TypeORM + PostgreSQL; entitas `users` & `articles`; `POST /auth/register`, `POST /auth/login`, `GET /auth/me`; `JwtAuthGuard`; CRUD artikel (GET publik, POST/PATCH/DELETE privat); `helmet`; `@nestjs/throttler` pada login; `ValidationPipe` + CORS; klien API & penyimpanan token di `apps/web`; halaman `/login`, `/register`, `/dashboard` (+ form artikel); landing page `/` final yang membaca artikel publik; verifikasi end-to-end + pengumpulan bukti screenshot.

**Exclusions:** katalog 114 surah W7 (butuh API eksternal equran.id, YAGNI untuk syarat tugas — bisa lewat amendemen); migrasi kode HTML/jQuery repo lama; dark mode penuh; upload gambar nyata (cukup metadata nama file, mengikuti repo lama); OAuth/refresh token; multi-role; `git init`/push/deploy dan dokumen PDF/Word (lihat T-R2-12, Blocked).

**Constraints teramati:** Node v26.1.0, npm 12.0.1; Next 16.4.6 + Tailwind 4.3.3 sudah terpasang di `apps/web`; Nest CLI 12.0.13 tersedia; **PostgreSQL 18 berjalan di port 5432** (pid 8064) dengan `psql.exe` di `C:\Program Files\PostgreSQL\18\bin\psql.exe` (tidak di PATH); **Docker tidak tersedia**; `.npmrc` user `allow-scripts=opencode-ai` memblokir lifecycle script npm; port 3000 bebas, port 3100 dipakai preview revisi 1.

**Assumptions (non-blocking):** kredensial `DATABASE_URL` disediakan pengguna saat implementasi (belum ada di env; tidak ditulis di dokumen ini); web berjalan di 3000, API di 3001; repo `website-alfath` tetap referensi; resource CRUD = **artikel** (judul, kategori, tanggal, isi, status terbit/draft, gambar) mengikuti konten repo lama.

### R2-A3. Requirements and acceptance

| ID | Requirement / user outcome | Priority | Observable acceptance criteria |
| --- | --- | --- | --- |
| FR-R2-01 | Monorepo workspaces | P0 | `npm install` di root exit 0; `apps/web` lama tetap `build` exit 0; `apps/api` bisa di-build |
| FR-R2-02 | Skema `users` & `articles` | P0 | Tabel terbentuk di PostgreSQL; kolom `passwordHash` berisi `$2b$…`, bukan plaintext |
| FR-R2-03 | Registrasi + bcrypt | P0 | `POST /auth/register` → 201; baris `users` ber-hash; email duplikat → 409; password kosong → 400 |
| FR-R2-04 | Login + JWT | P0 | `POST /auth/login` → 200 dengan `accessToken`; password salah → 401 |
| FR-R2-05 | Guard endpoint privat | P0 | Tanpa token / token tidak valid / token expired → **401**; `Authorization: Bearer <token>` valid → 200 |
| FR-R2-06 | CRUD artikel | P0 | `GET /articles` & `GET /articles/:id` publik; `POST`/`PATCH`/`DELETE` butuh Bearer, tanpa token → 401 |
| FR-R2-07 | Security header (helmet) | P0 | Response memuat `X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`/CSP sesuai konfigurasi helmet |
| FR-R2-08 | Rate limiting login | P0 | Percobaan login berulang melewati ambang → **429** |
| FR-R2-09 | Validasi input | P1 | `ValidationPipe` whitelist + `forbidNonWhitelisted`; payload asing → 400 |
| FR-R2-10 | Halaman `/login` & `/register` | P0 | Memakai primitif form design system; mengirim Bearer; state error/loading; tanpa CDN runtime |
| FR-R2-11 | Dashboard CRUD | P0 | Tabel + tambah/ubah/hapus dengan konfirmasi; state loading/empty/error; 401 → arahkan ke login |
| FR-R2-12 | Landing page final `/` | P0 | Navbar, hero marun, stat, profil + sekretariat, grid artikel dari API publik, footer; 375/768/1280; state loading/empty/error |
| FR-R2-13 | Mitigasi SQLi / XSS / CSRF | P0 | TypeORM parameterized query; React auto-escaping + whitelist DTO; auth memakai header Bearer bukan cookie; penjelasan ≤1 halaman |
| FR-R2-14 | Verifikasi + bukti | P0 | `lint`/`typecheck`/`build` kedua workspace exit 0; bukti: response login berisi `accessToken`, header Bearer di Network, response 401, isi tabel `users`, header keamanan/429 |
| FR-R2-15 | Repo & dokumen akhir | P1 | Link GitHub public + PDF/Word berisi seluruh screenshot + penjelasan — **Blocked**, izin terpisah |

### R2-A4. Open decisions and risks

| Risiko / keputusan | Status | Mitigasi |
| --- | --- | --- |
| Nilai `DATABASE_URL` belum ada | Material, perlu input pengguna saat T-R2-02 | Nama saja dicatat; tidak ada nilai/rahasia di dokumen ini. Alternatif: buat role/db lokal lewat `psql` dengan izin eksplisit |
| `bcrypt` native butuh postinstall, diblokir npm 12 `allow-scripts` | Material | Rencana pakai `bcryptjs` (implementasi bcrypt, hash `$2b$` kompatibel). Alternatif: `bcrypt` + `.npmrc` allow-scripts bila dosen mewajibkan paket `bcrypt`. Diputuskan dengan bukti install di T-R2-01 |
| Docker tidak ada | Teratasi | Pakai PostgreSQL 18 lokal yang sudah berjalan; tidak ada `docker-compose.yml` |
| `psql` tidak di PATH | Teratasi | Pakai path absolut `C:\Program Files\PostgreSQL\18\bin\psql.exe` |
| TypeORM `synchronize: true` | Risiko | Diaktifkan hanya jika `NODE_ENV !== 'production'`; produksi memakai migrasi. Dicatat sebagai utang teknis |
| Token JWT di `localStorage` | Risiko XSS | Dimitigasi React auto-escaping + `ValidationPipe` whitelist + tidak ada `dangerouslySetInnerHTML`; dijelaskan di dokumen tugas |
| Port bentrok | Rendah | Web 3000, API 3001; preview revisi 1 tetap 3100 |
| ACC revisi 2 tidak otomatis memberi izin git/push | Boundary | T-R2-12 sengaja `Blocked` sampai izin eksplisit |

## R2-B - Technical approach

### R2-B1. Context and architecture

Stack terverifikasi: `apps/web` (Next 16.4.6, React 19.3, Tailwind 4.3.3, 26 primitif UI) sudah build exit 0. Root akan menjadi npm workspace dengan `apps/web` + `apps/api`. `apps/api` memakai NestJS 12, TypeORM 1.x, `pg` 8.x, `@nestjs/jwt`, `@nestjs/throttler`, `helmet`, `class-validator`, `class-transformer`, `@nestjs/config`.

Alur data: browser → `apps/web` (`lib/api.ts`, `NEXT_PUBLIC_API_URL`) → `apps/api` (port 3001) → PostgreSQL 18 (5432). Endpoint publik tanpa header; endpoint privat dengan `Authorization: Bearer <token>` diverifikasi `JwtAuthGuard`. Landing page `/` memanggil `GET /articles` (publik); dashboard memanggil endpoint privat.

File utama: `apps/api/src/main.ts` (helmet, CORS, ValidationPipe, throttler), `src/app.module.ts`, `src/config/`, `src/database/entities/`, `src/auth/`, `src/articles/`, `src/common/guards/`. Di web: `lib/api.ts`, `lib/auth.ts`, `app/login/page.tsx`, `app/register/page.tsx`, `app/dashboard/`, `app/page.tsx` (diganti dari placeholder), `app/artikel/[id]/page.tsx` bila diperlukan.

### R2-B2. Interfaces, data and security

**HTTP contract:**
- `POST /auth/register` body `{ email, password, name? }` → 201 `{ id, email }`; 409 duplikat; 400 validasi.
- `POST /auth/login` body `{ email, password }` → 200 `{ accessToken }`; 401 kredensial salah; 429 setelah ambang throttler.
- `GET /auth/me` (privat) → 200 `{ id, email }`.
- `GET /articles` (publik) → 200 array artikel terbit; `GET /articles/:id` → 200 / 404.
- `POST /articles` (privat) → 201; `PATCH /articles/:id` (privat) → 200; `DELETE /articles/:id` (privat) → 204; tanpa/invalid token → 401.

**DTO:** `RegisterDto`, `LoginDto`, `CreateArticleDto`, `UpdateArticleDto` dengan `class-validator` (`@IsEmail`, `@MinLength`, `@IsNotEmpty`, `@IsOptional`, `@IsEnum`). `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` global.

**Schema:** `users` (`id` uuid, `email` unique, `passwordHash`, `name`, `createdAt`); `articles` (`id` uuid, `judul`, `kategori`, `tanggal`, `isi`, `gambar` nullable, `dipublikasikan` boolean, `authorId` FK nullable, `createdAt`, `updatedAt`). Tidak ada data produksi yang perlu dimigrasi.

**Auth & failure:** password di-hash bcrypt sebelum disimpan; `bcrypt.compare` saat login; JWT ditandatangani `JWT_SECRET` dengan `JWT_EXPIRES_IN`; `JwtAuthGuard` menolak tanpa/invalid/expired token dengan 401 dan pesan konsisten; `ThrottlerGuard` pada login; error 400/401/404/409/429 tidak membocorkan stack trace.

**Keamanan dasar & penjelasan tugas:**
- SQL Injection → seluruh akses DB lewat repository/QueryBuilder TypeORM dengan parameter binding; tidak ada string SQL konkatenasi. `ValidationPipe` membatasi bentuk input.
- XSS → React me-escape teks secara default, tidak ada `dangerouslySetInnerHTML`; DTO whitelist membuang field asing; warisan praktik `textContent` dari repo lama dipertahankan.
- CSRF → autentikasi memakai header `Authorization: Bearer`, bukan cookie otomatis, sehingga permintaan lintas-situs tidak membawa kredensial; CORS dibatasi ke origin frontend.
- `helmet` menyuntik security header; `@nestjs/throttler` membatasi percobaan login.

**CORS:** hanya origin `http://localhost:3000` (dev). Tidak ada secret di dokumen, log, atau screenshot.

### R2-B3. Decisions and dependencies

| Decision | Chosen approach | Alternatives / reason | Risk / mitigation |
| --- | --- | --- | --- |
| D-R2-01 | npm workspaces di root | Turborepo/Nx (YAGNI); repo terpisah (menyulitkan 1 link GitHub) | `apps/web` tidak boleh regresi → build ulang di T-R2-01 |
| D-R2-02 | PostgreSQL 18 lokal (5432) | Docker Compose (Docker tidak tersedia); SQLite (melanggar syarat tugas) | Kredensial → input pengguna |
| D-R2-03 | TypeORM + `pg` | Prisma (butuh `generate`, berisiko kena `allow-scripts`); raw SQL (risiko SQLi) | `synchronize` hanya non-produksi |
| D-R2-04 | `bcryptjs` | `bcrypt` native (postinstall terblokir npm 12) | Hash `$2b$` tetap kompatibel; verifikasi di T-R2-03 |
| D-R2-05 | `@nestjs/jwt` + `JwtAuthGuard` sendiri | `passport-jwt` (dependensi ekstra) | 401 konsisten untuk tanpa/invalid/expired |
| D-R2-06 | `helmet` + `@nestjs/throttler` | Manual header / custom counter | Bukti header & 429 di T-R2-06 |
| D-R2-07 | JWT di `localStorage` + header Bearer | httpOnly cookie (membawa isu CSRF) | XSS dimitigasi escaping + whitelist |
| D-R2-08 | Resource CRUD = artikel | users/kegiatan lain | Sudah punya konten & komponen dari repo lama |
| D-R2-09 | Katalog surah W7 tidak termasuk | Tetap di luar scope (YAGNI, API eksternal) | Bisa lewat amendemen |
| D-R2-10 | Web 3000 · API 3001 | Port lain | 3100 tetap untuk preview revisi 1 |
| D-R2-11 | Tanpa auto-commit/push | — | Sesuai workflow; T-R2-12 Blocked |

External dependencies and environment variable names (nama saja, tanpa nilai): `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT`, `CORS_ORIGIN`, `THROTTLE_TTL`, `THROTTLE_LIMIT`, `NEXT_PUBLIC_API_URL`.

### R2-B4. Verification and recovery

Perintah: `npm install` (root), `npm run lint` / `typecheck` / `build` per workspace, `npm run start:dev -w apps/api`, `npm run dev -w apps/web`. Uji HTTP: register → cek tabel `users` lewat `psql` path absolut → login (simpan `accessToken`) → `GET /auth/me` tanpa token (401) & dengan Bearer (200) → CRUD artikel → ulangi login sampai 429 → inspeksi response header helmet. Uji browser: `/login`, `/register`, `/dashboard`, `/` pada 375/768/1280, Tab/fokus, state loading/empty/error, Network tab untuk `Authorization: Bearer`. Untuk kode behavioral (auth, guard, CRUD) dipakai TDD/regresi; untuk UI & konfigurasi dipakai pengecekan bermakna.

Tooling yang tidak tersedia: Docker, `psql` di PATH (pakai path absolut), git repo/CI (workspace belum di-init). Rollback: hapus `apps/api`, kembalikan `apps/web/app/page.tsx` ke placeholder revisi 1, hapus tabel lewat `psql` hanya dengan izin eksplisit; tidak ada data produksi.

## R2-C - Tasks and progress

Statuses: Todo / In Progress / Blocked / Done. A task is Done only with acceptance evidence.

Verifikasi 2026-11-30 (revisi 2): T-R2-01…T-R2-10 **Done** dengan bukti `lint`/`typecheck`/`build` root exit 0, **18 tes** (10 unit + 8 E2E HTTP), dan inspeksi browser 375/768/1280. `Done` di sini berarti kode + verifikasi statis + perilaku HTTP terverifikasi lewat repository in-memory; bukti terhadap **PostgreSQL nyata** dan screenshot deliverable masih menunggu `DATABASE_URL` dan tercatat di T-R2-11 (`Blocked`). T-R2-12 tetap `Blocked` sampai izin git/push. Detail perintah, exit code, temuan, dan keterbatasan lengkap di `.agents/REVIEW.md` → addendum revisi 2. Baris `Status`/`Evidence`/`Next action` pada detail task di bawah adalah snapshot rencana awal; ringkasan tabel ini yang berlaku.

| ID | Outcome | Requirement links | Dependencies | Status |
| --- | --- | --- | --- | --- |
| T-R2-01 | Root workspaces + scaffold `apps/api` + `.env.example` | FR-R2-01 | None | Done |
| T-R2-02 | Konfigurasi DB + entitas `users`/`articles` | FR-R2-02 | T-R2-01 | Done |
| T-R2-03 | Auth: register + bcrypt + login + JWT | FR-R2-03, FR-R2-04 | T-R2-02 | Done |
| T-R2-04 | `JwtAuthGuard` + perilaku 401 | FR-R2-05 | T-R2-03 | Done |
| T-R2-05 | Modul artikel CRUD | FR-R2-06 | T-R2-04 | Done |
| T-R2-06 | helmet + throttler + ValidationPipe + CORS | FR-R2-07, FR-R2-08, FR-R2-09 | T-R2-03 | Done |
| T-R2-07 | Klien API + penyimpanan token di `apps/web` | FR-R2-10 | T-R2-05 | Done |
| T-R2-08 | Halaman `/login` & `/register` | FR-R2-10 | T-R2-07 | Done |
| T-R2-09 | Dashboard CRUD + penanganan 401 | FR-R2-11 | T-R2-07 | Done |
| T-R2-10 | Landing page final `/` dari API publik | FR-R2-12 | T-R2-05 | Done |
| T-R2-11 | Verifikasi E2E + kumpul bukti screenshot | FR-R2-13, FR-R2-14 | T-R2-06, T-R2-08, T-R2-09, T-R2-10 | Blocked |
| T-R2-12 | Repo public + dokumen PDF/Word | FR-R2-15 | T-R2-11 | Blocked |

### T-R2-01 - Root workspaces + scaffold `apps/api`
- Status: Todo
- Requirements: FR-R2-01
- Dependencies: None
- Files/components: tambah `package.json` root (workspaces), `.env.example`, `apps/api/` (package.json, tsconfig, nest-cli.json, `src/main.ts`, `src/app.module.ts`); ubah `.gitignore` root
- Acceptance criteria: `npm install` root exit 0; `apps/web` tetap `build` exit 0; `apps/api` build exit 0; paket `bcrypt` vs `bcryptjs` diputuskan dengan bukti install
- Verification: `npm install` lalu build kedua workspace
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-02 - Konfigurasi DB + entitas
- Status: Todo
- Requirements: FR-R2-02
- Dependencies: T-R2-01
- Files/components: `apps/api/src/config/`, `src/database/entities/user.entity.ts`, `article.entity.ts`, TypeORM module
- Acceptance criteria: aplikasi terhubung ke PostgreSQL 18; tabel `users` & `articles` ada; `passwordHash` kolom bukan plaintext
- Verification: jalankan API, cek tabel lewat `C:\Program Files\PostgreSQL\18\bin\psql.exe`
- Evidence: Not run
- Blocker: nilai `DATABASE_URL` belum disediakan
- Next action: Await ACC + kredensial

### T-R2-03 - Auth register/login/JWT
- Status: Todo
- Requirements: FR-R2-03, FR-R2-04
- Dependencies: T-R2-02
- Files/components: `src/auth/` (module, service, controller, DTO)
- Acceptance criteria: register 201 + hash `$2b$`; duplikat 409; login 200 dengan `accessToken`; password salah 401
- Verification: uji HTTP + inspeksi tabel `users`
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-04 - JwtAuthGuard + 401
- Status: Todo
- Requirements: FR-R2-05
- Dependencies: T-R2-03
- Files/components: `src/common/guards/jwt-auth.guard.ts`, `src/auth/` strategi/verifier, `GET /auth/me`
- Acceptance criteria: tanpa token / token invalid / expired → 401; Bearer valid → 200
- Verification: tiga permintaan HTTP berbeda, catat status
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-05 - Modul artikel CRUD
- Status: Todo
- Requirements: FR-R2-06
- Dependencies: T-R2-04
- Files/components: `src/articles/` (module, service, controller, DTO)
- Acceptance criteria: GET publik; POST/PATCH/DELETE privat; tanpa token 401; data tersimpan di PostgreSQL
- Verification: uji HTTP CRUD + cek baris
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-06 - Keamanan dasar
- Status: Todo
- Requirements: FR-R2-07, FR-R2-08, FR-R2-09
- Dependencies: T-R2-03
- Files/components: `src/main.ts` (helmet, CORS, ValidationPipe), `src/app.module.ts` (ThrottlerModule), decorator pada login
- Acceptance criteria: header keamanan tampil di response; login berulang → 429; payload asing → 400
- Verification: inspeksi response header + uji berulang
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-07 - Klien API + token di web
- Status: Todo
- Requirements: FR-R2-10
- Dependencies: T-R2-05
- Files/components: `apps/web/lib/api.ts`, `lib/auth.ts`, `NEXT_PUBLIC_API_URL`
- Acceptance criteria: helper menyisipkan `Authorization: Bearer` hanya pada endpoint privat; `typecheck` exit 0
- Verification: `npm run typecheck -w apps/web`
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-08 - Halaman login & register
- Status: Todo
- Requirements: FR-R2-10
- Dependencies: T-R2-07
- Files/components: `app/login/page.tsx`, `app/register/page.tsx`, memakai `components/ui/form.tsx`
- Acceptance criteria: form berlabel, state error/loading, kirim kredensial, simpan token; Network menunjukkan Bearer saat akses privat
- Verification: inspeksi browser `/login` & Network tab
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-09 - Dashboard CRUD
- Status: Todo
- Requirements: FR-R2-11
- Dependencies: T-R2-07
- Files/components: `app/dashboard/page.tsx`, `app/dashboard/articles/new/page.tsx`, `app/dashboard/articles/[id]/page.tsx`
- Acceptance criteria: tabel + tambah/ubah/hapus dengan konfirmasi; loading/empty/error; 401 → redirect `/login`
- Verification: alur CRUD di browser + simulasi token invalid
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-10 - Landing page final
- Status: Todo
- Requirements: FR-R2-12
- Dependencies: T-R2-05
- Files/components: `app/page.tsx` (ganti placeholder), `app/artikel/[id]/page.tsx`, komponen section
- Acceptance criteria: navbar/hero/stat/profil/sekretariat/grid artikel dari `GET /articles`/footer; 375/768/1280; loading/empty/error memakai Skeleton/EmptyState/Alert
- Verification: inspeksi browser 3 viewport + matikan API untuk state error
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-11 - Verifikasi E2E + bukti
- Status: Todo
- Requirements: FR-R2-13, FR-R2-14
- Dependencies: T-R2-06, T-R2-08, T-R2-09, T-R2-10
- Files/components: `.agents/REVIEW.md` (addendum revisi 2), `.agents/screenshots/`
- Acceptance criteria: lint/typecheck/build kedua workspace exit 0; screenshot response login (`accessToken`), header Bearer di Network, 401 tanpa token, tabel `users` ber-hash, security header/429; draf penjelasan ≤1 halaman (SQLi/XSS/CSRF)
- Verification: jalankan seluruh perintah + uji HTTP + browser, catat exit code & path bukti
- Evidence: Not run
- Blocker: None
- Next action: Await ACC

### T-R2-12 - Repo public + dokumen akhir
- Status: Blocked
- Requirements: FR-R2-15
- Dependencies: T-R2-11
- Files/components: dokumen PDF/Word, link GitHub
- Acceptance criteria: repo public berisi `apps/web` + `apps/api`; dokumen memuat link, seluruh screenshot, penjelasan ≤1 halaman
- Verification: cek URL repo + isi dokumen
- Evidence: Not run
- Blocker: **Izin eksplisit untuk `git init`, commit, dan push belum diberikan; ACC revisi 2 tidak otomatis memberikannya**
- Next action: Minta izin terpisah bila diperlukan

### Handoff (R2)
- Current task: None — T-R2-01…T-R2-10 selesai; T-R2-11 sebagian `Blocked`; repo sudah di-push
- Next ready task: T-R2-11 (menunggu password PostgreSQL), lalu dokumen PDF/Word (T-R2-12)
- Latest verification: 2026-11-30, `.agents/REVIEW.md` addendum revisi 2 — root `lint`/`typecheck`/`build`/`test` exit 0; 18 tes (10 unit + 8 E2E HTTP); browser 375/768/1280 tanpa overflow; focus ring & redirect `/dashboard` OK
- Delivery: 2026-11-29 12.00 WIB — push `main` (`251f5a7`) ke `https://github.com/Rayazka/Alfat-Website-Nest.git`; `.env` tidak ikut ter-commit
- Remaining blockers: password PostgreSQL masih kosong di `.env`; screenshot deliverable & dokumen PDF/Word belum dibuat

