# Design Spec — Pondasi Design System LDK Al-Fath

- Tanggal: 2026-11-30
- Revisi: 1 (Approved)
- Status: Disetujui (ACC diterima)
- Sumber brief: percakapan 2026-11-30 + repo referensi `https://github.com/Rayazka/website-alfath`
- Approval reference: pengguna menjawab **`acc`** pada pertanyaan: *"ACC? Setuju dengan design + scope di atas? Kalau ya, saya lanjut: tulis spec → self-review → `.agents/1-PRD-UTUH.md` Part A/B/C → implementasi, tanpa menanyakan lagi tiap task dalam scope ini."*
- Keputusan sebelumnya yang membentuk baseline (kutipan apa adanya):
  1. *"A. Satu monorepo, satu app Next.js: landing page + login/register + dashboard CRUD, semua pakai design system yang sama."*
  2. *"Setia + rapikan — rekomendasi / Pakai logo & marun #9B1C1C/#7F1D1D + cream sebagai satu-satunya sumber warna, satukan dua generasi palet jadi token 3-lapis (primitive → semantic → component), tambahkan pairing font yang proper, dan samakan radius/shadow/spacing. Tetap jelas "Al-Fath", tapi konsisten & lebih premium."*
  3. *"1"* — pendekatan CSS variables 3-lapis + Tailwind v4 `@theme inline`.
- Scope yang diizinkan: dokumentasi spec, record proyek (`.agents/`), dan implementasi pondasi design system pada `apps/web`.
- Tidak diizinkan / tidak dilakukan: auto-commit, push, merge, deploy. Workspace belum berupa git repo, sehingga `git commit` tidak tersedia; sesuai workflow pengguna, tidak ada auto-commit.

---

## 1. Konteks dan sumber

Proyek ini hijau: `D:\Project\landing-page-alfath` awalnya kosong dan bukan git repo. Repo `Rayazka/website-alfath` (public, 7 commit, HEAD `1613bf7`) dipakai sebagai **referensi identitas, aset, struktur section, dan konten**, bukan sebagai basis kode.

Temuan audit (dibaca dari clone di temp, bukan dari workspace):

| Sumber | Temuan |
| --- | --- |
| `README.md` | LDK Al-Fath Telkom University — website profil & artikel; progres mingguan W2→W7; belum ada backend/database, data dummy/localStorage |
| `index.html:13` | `alfath: { maroon: '#9B1C1C', maroonDark: '#7F1D1D', cream: '#FFF7F5' }` |
| `index.html:53` | Hero `bg-gradient-to-br from-alfath-maroon to-alfath-maroonDark` |
| `style/style.css:1-13` | Arsip W3: `--merah #A31621`, `--marun #6A0F16`, `--merah-terang #C81E2B`, `--krem #F6F4F0`, `--abu-teks #4A4A4A`, `--hitam #1F1B1B`, `--garis #E8E0D8`, `--radius 12px`, shadow `rgba(106,15,22,.10)` / `rgba(163,22,33,.18)`, font Segoe UI |
| `assets/` | Logo `logo-alfath-merah.png`, `logo-alfath-merah-tagline.png`, `logo-alfath-putih.png`, `logo-alfath-putih-tagline.png` (PNG, tidak ada SVG) |
| `index.html:20-49,97-160` | Navbar sticky h-16 + drawer mobile, hero, 4 kartu stat `border-l-4`, profil + sekretariat, grid artikel 1/2/3, footer gelap |
| `script.js:89` | Badge kategori masih warna-warni: Kajian=red, Kegiatan=emerald, Opini=sky |
| `login.html`, `dashboard.html`, `data.html`, `form-upload.html` | Form centered, sidebar admin + topbar, tabel responsif, validasi inline, fokus `focus:ring-2 focus:ring-alfath-maroon` |
| `tests/article-data.test.js`, `surah.js` | Sudah ada budaya `textContent` (mitigasi XSS) dan state loading/success/error + "Coba Lagi" |

**Masalah yang dipecahkan:** dua generasi palet belum sinkron, nilai warna hardcode per kelas (tidak ada token semantik), badge kategori tidak konsisten, font masih default system, dan seluruh aset styling bergantung pada CDN eksternal (Tailwind CDN, jQuery, Axios).

## 2. Tujuan dan non-tujuan

**Tujuan:** satu fondasi visual yang konsisten, ter-dokumentasi, dan dapat dipakai ulang oleh landing page publik maupun area terautentikasi (login/register/dashboard CRUD), tetap terbaca sebagai "Al-Fath".

**Non-tujuan (YAGNI, fase lain):** halaman landing page final; halaman login/register final; dashboard CRUD final; backend NestJS + PostgreSQL + JWT + helmet + rate limiting; katalog 114 surah W7; migrasi kode repo lama; dark mode penuh; pembuatan dokumen PDF/Word tugas; screenshot bukti JWT.

## 3. Arsitektur token (3 lapis)

Implementasi: **CSS custom properties 3 lapis + Tailwind v4 `@theme inline`**. Docs Tailwind v4 mengonfirmasi `@theme inline` adalah mekanisme resmi saat theme variable mereferensikan `var()` lain; tanpa `inline`, nilai resolve pada scope yang keliru.

Tiga lapis sengaja memakai prefix berbeda agar tidak terjadi self-reference:

| Lapis | Prefix | Lokasi | Aturan |
| --- | --- | --- | --- |
| Primitive | `--p-*` | `:root` di `globals.css` | Nilai mentah. Tidak boleh dipakai langsung oleh komponen. |
| Semantic | `--s-*` | `:root` | Alias makna. Menjadi satu-satunya tempat override tema (`[data-theme="dark"]`). |
| Component | `--c-*` | `:root` | Alias per-komponen. Komponen tidak boleh memuat nilai hex literal; warna dirujuk lewat utility hasil bridge atau `var(--c-*)` / `var(--s-*)`. |
| Bridge | `--color-*`, `--radius-*`, `--shadow-*`, `--font-*` | `@theme inline` | Memetakan `--s-*`/`--p-*` menjadi utility Tailwind. Bukan lapis keempat; murni adapter. |

**Aturan keras:** tidak ada hex literal di dalam `apps/web/components/**`. Nilai warna hanya muncul di lapis primitive dan di tiga token feedback fungsional.

### 3.1 Primitive — warna

| Token | Nilai | Asal |
| --- | --- | --- |
| `--p-maroon-50` | `#FFF7F5` | `alfath.cream` (W4) |
| `--p-maroon-100` | `#FBE4E1` | turunan |
| `--p-maroon-200` | `#F2C4BE` | turunan |
| `--p-maroon-300` | `#E39A91` | turunan |
| `--p-maroon-400` | `#D2645C` | turunan |
| `--p-maroon-500` | `#C81E2B` | `--merah-terang` (W3) |
| `--p-maroon-600` | `#A31621` | `--merah` (W3) |
| `--p-maroon-700` | `#9B1C1C` | **kanonik brand** (W4) |
| `--p-maroon-800` | `#7F1D1D` | `maroonDark` (W4) |
| `--p-maroon-900` | `#6A0F16` | `--marun` (W3) |
| `--p-ink-900` | `#1F1B1B` | `--hitam` |
| `--p-ink-700` | `#4A4A4A` | `--abu-teks` |
| `--p-ink-500` | `#6B6560` | turunan |
| `--p-line` | `#E8E0D8` | `--garis` |
| `--p-cream` | `#F6F4F0` | `--krem` |
| `--p-white` | `#FFFFFF` | `--putih` |
| `--p-footer` | `#111827` | footer gelap W4 |

Pemetaan peninggalan: `#A31621 → p-maroon-600`, `#6A0F16 → p-maroon-900`, `#C81E2B → p-maroon-500`, `#F6F4F0 → p-cream`, `#9B1C1C → p-maroon-700`, `#7F1D1D → p-maroon-800`. Nilai lama tidak dipakai langsung lagi.

### 3.2 Semantic

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--s-brand` | `var(--p-maroon-700)` | Aksi utama, eyebrow, border aksen |
| `--s-brand-strong` | `var(--p-maroon-800)` | Hover, hero gradient |
| `--s-brand-soft` | `var(--p-maroon-50)` | Surface tint, badge soft |
| `--s-brand-tint` | `var(--p-maroon-100)` | Badge kuat, file input |
| `--s-on-brand` | `var(--p-white)` | Teks di atas brand |
| `--s-surface` | `var(--p-white)` | Kartu, navbar, input |
| `--s-surface-subtle` | `var(--p-cream)` | Section alternatif, sekretariat |
| `--s-surface-inverse` | `var(--p-footer)` | Footer |
| `--s-ink` | `var(--p-ink-900)` | Teks utama |
| `--s-muted` | `var(--p-ink-700)` | Teks sekunder |
| `--s-subtle` | `var(--p-ink-500)` | Placeholder, metadata |
| `--s-line` | `var(--p-line)` | Border, divider |
| `--s-focus` | `var(--s-brand)` | Focus ring |
| `--s-danger` | `var(--p-maroon-700)` | Error validasi |
| `--s-warning` | `#B45309` | Peringatan (fungsional) |
| `--s-success` | `#15803D` | Sukses (fungsional) |

**Asumsi yang disetujui secara diam-diam (tidak ada koreksi dari pengguna):** frasa "satu-satunya sumber warna" berlaku untuk warna **brand/dekoratif**. Tiga warna fungsional sangat terbatas (`warning`, `success`, `danger`) tetap ada **hanya** untuk feedback validasi/status, karena aksesibilitas menuntut error dapat dibedakan dari sukses. `danger` memakai marun sendiri. Ketiganya dilarang dipakai untuk dekorasi atau badge kategori.

### 3.3 Component (representatif)

`--c-button-primary-bg: var(--s-brand)` · `--c-button-primary-bg-hover: var(--s-brand-strong)` · `--c-button-primary-fg: var(--s-on-brand)` · `--c-button-secondary-bg: var(--s-surface)` · `--c-button-secondary-border: var(--s-line)` · `--c-button-ghost-fg: var(--s-brand)` · `--c-card-bg: var(--s-surface)` · `--c-card-border: var(--s-line)` · `--c-card-shadow: var(--p-shadow-2)` · `--c-input-bg: var(--s-surface)` · `--c-input-border: var(--s-line)` · `--c-input-border-error: var(--s-danger)` · `--c-input-ring: var(--s-focus)` · `--c-badge-bg: var(--s-brand-soft)` · `--c-badge-fg: var(--s-brand-strong)` · `--c-badge-strong-bg: var(--s-brand-tint)` · `--c-navbar-bg: var(--s-surface)` · `--c-navbar-height: 4rem` · `--c-sidebar-active-bg: var(--s-brand)` · `--c-sidebar-active-fg: var(--s-on-brand)` · `--c-table-header-bg: var(--s-surface-subtle)` · `--c-table-row-border: var(--s-line)` · `--c-footer-bg: var(--s-surface-inverse)` · `--c-footer-fg: var(--s-on-brand)` · `--c-skeleton-bg: var(--p-maroon-100)` · `--c-focus-ring-width: 2px` · `--c-focus-ring-offset: 2px`.

### 3.4 Bridge `@theme inline`

```css
@theme inline {
  --color-brand: var(--s-brand);
  --color-brand-strong: var(--s-brand-strong);
  --color-brand-soft: var(--s-brand-soft);
  --color-surface: var(--s-surface);
  --color-ink: var(--s-ink);
  --color-muted: var(--s-muted);
  --color-line: var(--s-line);
  --color-focus: var(--s-focus);
  --color-danger: var(--s-danger);
  --color-warning: var(--s-warning);
  --color-success: var(--s-success);
  --radius-card: var(--p-radius-md);
  --radius-control: var(--p-radius-sm);
  --shadow-card: var(--p-shadow-2);
  --shadow-card-hover: var(--p-shadow-3);
  --font-display: var(--p-font-display);
  --font-sans: var(--p-font-sans);
  --font-arabic: var(--p-font-arabic);
}
```

Dark mode hanya menimpa `--s-*` di bawah `[data-theme="dark"]`; primitive dan komponen tidak berubah. Struktur ini disiapkan, belum diaktifkan.

## 4. Tipografi

| Peran | Font | Alasan |
| --- | --- | --- |
| Display (h1/h2, hero, judul section) | **Fraunces** (variable serif) | Hangat, editorial, memberi kesan premium tanpa meninggalkan identitas |
| Body & UI | **Plus Jakarta Sans** | Foundry Indonesia (Tokotype), keterbacaan UI tinggi, relevan dengan Telkom University |
| Arab (`الفتح`, nama surah) | **Amiri** | Naskh untuk teks Al-Qur'an; mewarisi katalog W7 |

Dimuat lewat `next/font` (self-hosted saat build, `display: swap`, subset latin + arab). Menghapus ketergantungan CDN repo lama dan kompatibel dengan CSP ketat yang dibutuhkan syarat keamanan tugas.

Skala: 12/16 · 14/20 · 16/26 · 18/28 · 20/30 · 24/32 · 30/38 · 36/44 · 48/56 · 60/68. Body line-height 1.7 (dipertahankan dari `style/style.css:30`), heading 1.1–1.2, display tracking `-0.02em`, eyebrow uppercase 12px / `0.16em` / warna brand.

## 5. Fondasi non-warna

- **Spacing (basis 4px):** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.
- **Radius:** 8px kontrol (`--p-radius-sm`), 12px kartu (`--p-radius-md`), 16px section (`--p-radius-lg`), `9999px` pill.
- **Shadow:** `0 1px 2px rgba(106,15,22,.06)` · `0 4px 16px rgba(106,15,22,.10)` · `0 10px 28px rgba(163,22,33,.18)`.
- **Motion:** 150ms (micro), 250ms (transisi), `cubic-bezier(.2,.8,.2,1)`; `@media (prefers-reduced-motion: reduce)` mematikan transisi/animasi.
- **Fokus:** `focus-visible` 2px ring + offset 2px, warna `--s-focus` (pola lama `focus:ring-2 … focus:ring-offset-2` dipertahankan).
- **Z-index:** nav 50 · overlay 60 · modal 70 · toast 80.
- **Breakpoint uji:** 375px · 768px · 1280px.

## 6. Inventaris komponen

`Container`, `Section`, `Logo` (merah/putih, ±tagline), `Heading`, `Text`, `Eyebrow`, `Link`, `Button` (primary/secondary/ghost/danger; sm/md/lg; loading/disabled/icon), `IconButton`, `Field`/`Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `FileInput`, `Card`, `Badge`, `Avatar`, `Skeleton`, `EmptyState`, `Alert`/`Toast`, `Pagination`, `Navbar` (sticky + drawer mobile), `Sidebar`/`Topbar`, `Table` (`overflow-x-auto`), `Spinner`.

Daftar di atas adalah scope komponen yang sah (**26 item**). Angka "18 primitif" yang tertera pada presentasi design di percakapan adalah label hitungan yang keliru; karena yang disetujui adalah daftar komponennya, koreksi ini bersifat klarifikasi non-material dan tidak mengubah scope ACC.

Varian komponen boleh memakai `class-variance-authority` tipis di atas token (token tetap di CSS, varian di TS). `cn()` dari `clsx` + `tailwind-merge` untuk menggabungkan kelas.

Badge kategori (Kajian / Berita Kegiatan / Opini) **disatukan** menjadi tiga tingkat marun-soft (`--c-badge-bg`, `--c-badge-strong-bg`, dan varian netral), menggantikan `emerald`/`sky` lama.

## 7. State, aksesibilitas, responsif

Setiap komponen menyediakan state: default, hover, `focus-visible`, disabled, loading, error, empty. Form memakai `<label>` terkait, `aria-describedby` untuk helper/error, `aria-invalid`, dan pesan inline. Komponen interaktif punya accessible name; tabel punya header yang benar; drawer mobile mendukung Escape dan mengembalikan fokus ke pemicu. Kontras target WCAG AA: `--s-on-brand` di atas `--s-brand` ≥ 4.5:1, `--s-muted` di atas `--s-surface` ≥ 4.5:1. Reduced motion dihormati.

## 8. Struktur file

```
apps/web/app/globals.css                 # 3-lapis token, @theme inline, reset/base
apps/web/app/layout.tsx                  # next/font: Fraunces, Plus Jakarta Sans, Amiri
apps/web/app/ds/page.tsx                 # showcase token + seluruh komponen (verifikasi visual)
apps/web/components/ui/*.tsx             # primitif komponen
apps/web/components/brand/Logo.tsx
apps/web/lib/cn.ts
apps/web/lib/tokens.ts                   # daftar token ter-typed untuk dokumentasi
apps/web/public/assets/                  # 4 logo PNG dari repo lama
apps/web/package.json, tsconfig.json, next.config.ts, postcss.config.mjs, eslint.config.mjs
.gitignore                               # .superpowers/, node_modules, .env*
docs/superpowers/specs/2026-11-30-alfath-design-system-design.md  (dokumen ini)
.agents/1-PRD-UTUH.md                   # Part A/B/C
.agents/2-DESIGN.md                     # record keputusan visual
.agents/REVIEW.md                       # bukti verifikasi
```

Shell Next.js dibuat **minimal** hanya agar `/ds` dapat dirender; bukan halaman landing page final.

## 9. Kriteria sukses dan verifikasi

1. `/ds` menampilkan tiap token (swatch + nilai) dan tiap komponen dalam state default/hover/focus/disabled/loading/error/empty.
2. Pemeriksaan `grep` tidak menemukan hex literal di `apps/web/components/**`.
3. `lint`, `typecheck`, `build` seluruhnya exit 0; hasil dicatat di `.agents/REVIEW.md`.
4. Responsif 375/768/1280; navigasi Tab + `focus-visible`; accessible names; reduced motion; state error/empty/loading.
5. Kontras WCAG AA terpenuhi untuk pasangan teks/surface di atas.
6. Perbandingan visual dengan `assets/progress/w4_1b.png`: masih terbaca "Al-Fath".
7. Tidak ada request font/CDN eksternal saat runtime.

Verifikasi untuk artefak visual/konfigurasi memakai pengecekan yang bermakna (build, lint, typecheck, inspeksi browser, grep token); tidak dibuat-buat tes gagal untuk perubahan yang murni visual.

## 10. Risiko dan mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Font self-hosted menambah bundle | Variable font + subset latin/arab + `display: swap` |
| Logo hanya PNG, latar putih mengganggu di footer gelap | Pakai `logo-alfath-putih*.png` pada surface gelap; kebutuhan SVG dicatat sebagai utang teknis |
| Tailwind v4 berbeda dari Tailwind CDN v3 repo lama | Tidak ada kode lama yang diport; transisi terkendali lewat token semantic |
| `@theme inline` mensyaratkan Tailwind v4 | Versi dipastikan di `package.json`, bukan CDN |
| "Satu sumber warna" vs kebutuhan status form | Tiga warna fungsional terbatas, hanya untuk feedback; didokumentasikan sebagai asumsi di §3.2 |
| Belum ada backend/DB | `/ds` murni statis, tanpa panggilan API dan tanpa auth |

## 11. Kaitan dengan syarat tugas (catatan, bukan deliverable)

Pondasi ini men-support bagian keamanan tugas: tidak ada CDN runtime sehingga CSP ketat dan `helmet` di fase backend tidak bertabrakan; praktik render teks lewat `textContent` dari repo lama tetap dibawa ke fase aplikasi sebagai salah satu mitigasi XSS. Penjelasan resmi "bagian kode yang menangani JWT Auth dan keamanan dasar" ditulis pada fase #3/#5, bukan di sini.

## 12. Keterbatasan alat

- Workspace bukan git repo → `git commit` tidak tersedia; sesuai workflow tidak ada auto-commit. Inisialisasi git dan link repo GitHub adalah bagian dari deliverable tugas fase akhir dan memerlukan izin terpisah.
- Tidak ada SVG logo; hanya 4 PNG dari repo lama.
- Visual companion berjalan di `http://localhost:51881` (server lokal, bukan layanan eksternal).
