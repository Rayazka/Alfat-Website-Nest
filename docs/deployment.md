# Deployment Al-Fath

Gunakan dua service dari root monorepo dan satu PostgreSQL kosong (versi 14 atau lebih baru). Pakai Node 24 dan npm ci --include=dev di kedua build. Jangan unggah .env. Buat domain HTTPS terpisah untuk web dan API.

| Service | Build | Start | Health check |
| --- | --- | --- | --- |
| API | npm run build -w @alfath/api | npm run start:prod -w @alfath/api | /articles |
| Web | npm run build -w @alfath/web | npm run start -w @alfath/web | / |

## API

- NODE_ENV=production. Gunakan PORT dari platform.
- DATABASE_URL mengacu ke URL privat PostgreSQL dari layanan database. Di Railway, gunakan referensi ${{Postgres.DATABASE_URL}} jika nama service Postgres.
- JWT_SECRET wajib acak, minimal 32 karakter. Buat nilai unik di pengelola rahasia.
- CORS_ORIGIN berisi origin HTTPS web tanpa path atau slash akhir.
- GROQ_API_KEY hanya di backend. GROQ_MODEL=openai/gpt-oss-20b. Tanpa key, endpoint AI mengembalikan 503.
- Opsi lain mengikuti .env.example. TTL throttle dan timeout AI dalam milidetik, masa berlaku JWT dalam detik.
- Jalankan satu replika saat migrasi awal. TypeORM menjalankan migrasi tertunda saat startup. Jangan arahkan migrasi awal ke database yang sudah berisi tabel dari synchronize. Cadangkan data sebelum perubahan skema.

## Web

Tetapkan NEXT_PUBLIC_API_URL ke origin HTTPS API sebelum build. Ulangi build setiap kali URL API berubah. Jangan masukkan rahasia ke variabel publik.

## Verifikasi

Buka /articles di domain API dan beranda web. Daftar dengan akun uji, login, lalu buka /dashboard/articles/new. Di DevTools Network, filter article-draft sebelum menekan Buat Draf AI. Periksa OPTIONS 204, POST 200 dan Access-Control-Allow-Origin. Sembunyikan Authorization dan cookie dari tangkapan layar. Pastikan draf tidak dipublikasikan otomatis.

Aplikasi kelas ini memberi hak editor ke semua pengguna yang mendaftar. Gunakan hanya data demonstrasi. Batasi registrasi dan hak kelola sebelum dipakai untuk konten organisasi.
