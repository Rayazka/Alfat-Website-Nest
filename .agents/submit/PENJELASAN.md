# Penjelasan Singkat — JWT Auth & Keamanan Dasar
### Tugas Perkuliahan Pekan 11 · LDK Al-Fath Telkom University

Aplikasi ini adalah website profil LDK Al-Fath dengan satu resource yang bisa di-CRUD, yaitu **artikel** (judul, kategori, tanggal, isi, status terbit). Backend memakai NestJS, frontend Next.js, dan datanya disimpan di PostgreSQL lewat TypeORM. Halaman publik menampilkan artikel, sedangkan admin harus login dulu untuk menambah, mengubah, atau menghapus artikel lewat dashboard.

## Bagian kode yang menangani JWT Auth

Registrasi dan login ada di `apps/api/src/auth/auth.service.ts`. Saat daftar, password tidak pernah disimpan apa adanya: `PasswordService` (`password.service.ts`) memanggil `bcryptjs.hash()` dengan 10 rounds, lalu hanya `passwordHash` yang masuk ke tabel `users`. Saat login, `bcryptjs.compare()` mencocokkan password yang dikirim dengan hash itu; kalau salah, saya sengaja memakai pesan "Kredensial tidak valid" yang sama untuk email tidak ditemukan maupun password salah supaya tidak membocorkan email mana yang terdaftar.

Kalau cocok, `AuthService` memanggil `TokenService.sign()` (`token.service.ts`) yang memakai `JwtService` dari `@nestjs/jwt`. Konfigurasi `JWT_SECRET` dan `JWT_EXPIRES_IN` dibaca dari `.env` lewat `ConfigService` di `JwtModule.registerAsync` (`auth.module.ts`), jadi kunci tidak hardcode di kode. Hasilnya dikirim sebagai `{ accessToken }` oleh `POST /auth/login` dengan status 200 (`@HttpCode(HttpStatus.OK)` di `auth.controller.ts`).

Di sisi frontend, token disimpan di `localStorage` oleh `apps/web/lib/auth.ts`. Setiap kali memanggil endpoint privat, `apps/web/lib/api.ts` menyisipkan header `Authorization: Bearer <token>`. Endpoint privat seperti `GET /auth/me`, `POST /articles`, `PATCH /articles/:id`, dan `DELETE /articles/:id` diberi `@UseGuards(JwtAuthGuard)` (lihat `articles.controller.ts`). `JwtAuthGuard` (`common/guards/jwt-auth.guard.ts`) mengambil header itu, memverifikasi tanda tangan dan masa berlaku token, lalu menolak dengan **401 Unauthorized** bila header tidak ada, bukan format Bearer, token palsu, atau sudah kedaluwarsa. Kalau valid, payload `sub` dan `email` ditempel ke `request.user`.

## Bagian kode yang menangani keamanan dasar

Di `apps/api/src/main.ts`, `app.use(helmet())` menyuntik security header seperti `X-Content-Type-Options: nosniff` dan `X-Frame-Options: SAMEORIGIN`, serta CORS dibatasi hanya ke origin frontend. `ValidationPipe` global dengan `whitelist: true` dan `forbidNonWhitelisted: true` membuang field asing dan menolak payload yang tidak sesuai DTO (`400`). Rate limiting memakai `ThrottlerModule.forRootAsync` di `auth.module.ts` dengan `@UseGuards(ThrottlerGuard)` khusus pada `POST /auth/login`, sehingga percobaan login berulang dari IP yang sama dibatasi dan menghasilkan **429**.

## Mitigasi ancaman

**SQL Injection** saya tangani dengan tidak pernah menyusun query dari string yang digabung dengan input. Semua akses database lewat repository dan QueryBuilder TypeORM yang memakai parameter binding, misalnya `findOne({ where: { email } })`; nilainya dikirim terpisah dari perintah SQL. DTO yang divalidasi `class-validator` plus `ValidationPipe` memastikan bentuk input sesuai sebelum sampai ke service.

**XSS** dimitigasi karena frontend React/Next.js me-escape teks secara otomatis dan saya tidak memakai `dangerouslySetInnerHTML`. Praktik lama repo sebelumnya yang merender teks pengguna lewat `textContent` juga saya pertahankan. `whitelist` pada DTO mencegah field tambahan masuk, dan `helmet` membatasi bagaimana browser boleh memuat konten. Saya sadar menyimpan JWT di `localStorage` punya risiko XSS; karena itu escaping dan validasi input menjadi lapisan utama, dan token dibuat berumur pendek lewat `JWT_EXPIRES_IN`.

**CSRF** tidak menjadi jalur serangan di sini karena autentikasi memakai header `Authorization: Bearer` yang harus ditambahkan secara eksplisit oleh JavaScript, bukan cookie yang dikirim otomatis browser. Ditambah CORS hanya mengizinkan origin frontend sendiri, jadi situs lain tidak bisa diam-diam memakai kredensial pengguna.
