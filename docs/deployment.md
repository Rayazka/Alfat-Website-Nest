# Deployment Al-Fath di Vercel

Gunakan satu proyek Vercel dengan root repositori ini. Biarkan konfigurasi build dan instalasi di dashboard mengikuti deteksi framework. vercel.json menentukan dua layanan publik, dengan aturan API lebih dulu.

| Layanan | Root | Jalur publik |
| --- | --- | --- |
| api (NestJS) | apps/api | /api/... |
| web (Next.js) | apps/web | Semua jalur lain, termasuk / dan /login |

Vercel mempertahankan awalan /api. NestJS memasangnya lewat setGlobalPrefix. Server Next.js memuat artikel beranda saat ada permintaan melalui binding web ke api. Vercel mengisi API_URL secara otomatis. Jangan membuat variabel ini di dashboard atau file env. Jika server gagal mengambil artikel, browser mencoba ulang lewat /api/articles. Login, dashboard dan AI memakai URL relatif dari browser.

## Konfigurasi

- Production memakai ALFATH_DATABASE_URL dari integrasi Neon. DATABASE_URL menjadi cadangan dan dipakai untuk pengembangan lokal. Gunakan database kosong untuk migrasi pertama, koneksi yang sesuai untuk serverless, dan database terpisah untuk preview.
- JWT_SECRET harus acak dan minimal 32 karakter untuk production. GROQ_API_KEY diperlukan untuk draf AI. GROQ_MODEL memakai openai/gpt-oss-20b secara default. Simpan rahasia hanya di environment server.
- Gunakan mode production di hosting. Jangan tetapkan PORT atau NEXT_PUBLIC_API_URL. CORS_ORIGIN opsional untuk satu origin tambahan yang tepercaya, tanpa path atau slash akhir.
- TypeORM menjalankan migrasi tertunda saat startup production. Hindari startup paralel selama migrasi pertama. Saat pengembangan lokal, synchronize aktif. Jangan gunakan database production untuk vercel dev.
- Registrasi saat ini memberi akses editor kepada semua pengguna terdaftar. Gunakan data demonstrasi dan batasi akses sebelum memuat konten organisasi.

## Pengujian

1. Jalankan npm ci di root. Salin .env.example ke .env jika belum ada dan isi kredensial lokal.
2. Jalankan npx vercel dev --local dari root, atau npx vercel dev untuk proyek yang sudah terhubung.
3. Periksa GET /api/articles (200), GET /api/auth/me tanpa token (401) dan GET /login (200). Pastikan artikel publik muncul dalam HTML awal beranda.
4. Login dan buka /dashboard/articles/new. POST /api/ai/article-draft harus menghasilkan 200 dan dipublikasikan=false. Catatan terlalu pendek harus menghasilkan 400.
5. Jalankan npm run build, npm test dan npm run lint. Build tidak memerlukan binding.

Untuk bukti CORS lintas origin, gunakan halaman dari origin kedua yang diizinkan dan panggil API publik melalui URL absolut. Permintaan pada domain utama adalah same-origin dan tidak membuktikan CORS. Sembunyikan token dan cookie dari tangkapan layar.

Dokumentasi Vercel https://vercel.com/docs/services
