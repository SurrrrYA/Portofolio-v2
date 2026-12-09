# Informasi Arsitektur & Teknis: Personal Portfolio CMS

Dokumen ini menjelaskan arsitektur, stack, skema database, endpoint API, alur autentikasi, dan konvensi teknis aplikasi **Personal Portfolio CMS**.

---

## 1. Arsitektur Keseluruhan

Aplikasi menggunakan arsitektur **decoupled**:

```text
Browser
  │
  ├── React SPA (public + admin)  ── Axios ──►  Laravel REST API
  │        Vite + Tailwind                         PHP 8.3+
  │                                                Sanctum Bearer Token
  │                                                     │
  └── Static build (dist)                               └── MySQL
                                                        └── Storage (public disk)
```

- **Frontend** bertanggung jawab pada UI, routing, animasi, form, dan state.
- **Backend** menyediakan REST API, validasi, autentikasi, CRUD, upload media, dan analytics.
- **Database** menyimpan seluruh konten portfolio dan data admin.
- **Storage** menyimpan file upload (gambar proyek, avatar, sertifikat, CV).

---

## 2. Stack & Versi

| Layer | Teknologi | Versi / Keterangan |
|---|---|---|
| Frontend | React | 19.3 |
| Build Tool | Vite | 8.3 |
| Styling | Tailwind CSS | 4.3 |
| Routing | React Router DOM | 7.18 |
| Animasi | Framer Motion | 14.14 |
| HTTP Client | Axios | 1.21 |
| Icon | Lucide React | 1.77 |
| Grafik | Recharts | 3.11 |
| Guided Tour | Driver.js | 1.14 |
| Linter | Oxlint | 1.90 |
| Backend | Laravel | 13.17 |
| Bahasa Backend | PHP | 8.3+ |
| Auth | Laravel Sanctum | 4.0 |
| Database | MySQL / MariaDB | 8.x / 10.x |
| Web Server Produksi | LiteSpeed / Apache (cPanel) | — |

---

## 3. Struktur Direktori

```text
backend/
├── app/Http/Controllers/Api/   # Public, Auth, Admin controllers
├── app/Models/                 # Eloquent models
├── config/                     # Konfigurasi Laravel
├── database/migrations/        # Skema database
├── database/seeders/           # Data awal portfolio
├── public/                     # Document root Laravel
├── resources/                  # Asset & view
├── routes/api.php              # 58 route API
├── storage/                    # Media upload
└── .env                        # Konfigurasi lokal (tidak di-commit)

frontend/
├── src/components/common/      # Reveal, TiltCard, CountUp, MagneticButton
├── src/components/portfolio/   # Section public + komponen UI
├── src/components/layout/      # Layout admin
├── src/contexts/               # Theme, Auth, Toast, ScrollDirection
├── src/lib/                    # Motion presets, formatter
├── src/pages/public/           # HomePage
├── src/pages/admin/            # Halaman dashboard admin
├── src/services/api.js         # Axios instance
└── dist/                       # Hasil build produksi (di-ignore)

dokumentasi/                    # PRD, panduan, arsitektur, progress, deployment
```

---

## 4. Skema Database

### Tabel Portfolio

| Tabel | Fungsi |
|---|---|
| `profiles` | Data pemilik: nama, headline, bio, about, email, phone, location, avatar, resume |
| `skill_categories` | Kategori skill + urutan |
| `skills` | Skill/teknologi: nama, kategori, level, icon, status publish |
| `projects` | Proyek: judul, slug, ringkasan, deskripsi, thumbnail, repo, demo, status, featured, publish |
| `project_images` | Galeri gambar per proyek |
| `project_skills` | Pivot many-to-many `projects` ↔ `skills` (**tech stack proyek**) |
| `certificates` | Sertifikat: penerbit, tanggal, credential, file, publish |
| `experiences` | Pengalaman: perusahaan, role, type (`Work`/`Internship`/`Freelance`/`Organization`), periode, deskripsi |
| `educations` | Pendidikan: institusi, gelar, bidang, tahun, IPK, deskripsi |
| `social_links` | Tautan sosial: platform, label, URL, icon, urutan, status |
| `media` | Metadata file upload: filename, path, mime, size, category |
| `contact_messages` | Pesan contact form + status (`unread`/`read`/`archived`) |
| `site_settings` | Key-value pengaturan situs, hero, SEO, typing roles |
| `guided_tour_steps` | Langkah Driver.js: target selector, posisi, urutan, aktif |
| `analytics_events` | Event kunjungan anonim: path, referrer, device, browser, visitor hash |

### Tabel Pendukung

| Tabel | Fungsi |
|---|---|
| `users` | Akun admin |
| `personal_access_tokens` | Token Sanctum |
| `cache`, `cache_locks` | Cache Laravel |
| `jobs`, `job_batches`, `failed_jobs` | Queue Laravel |
| `sessions` | Session |
| `password_reset_tokens` | Reset password |

---

## 5. Endpoint API (`/api/v1`)

Base URL development: `http://127.0.0.1:8000/api/v1`  
Base URL produksi: `https://domain-anda.com/api/v1` (jika satu domain).

### Publik

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/profile` | Profil pemilik |
| GET | `/projects` | Daftar proyek |
| GET | `/projects/{slug}` | Detail proyek + gambar + skills |
| GET | `/skills` | Kategori & skill terbit |
| GET | `/certificates` | Sertifikat terbit |
| GET | `/experiences` | Pengalaman terbit |
| GET | `/educations` | Pendidikan |
| GET | `/social-links` | Social links aktif |
| GET | `/site-settings` | Pengaturan publik |
| GET | `/guided-tour` | Langkah tour aktif |
| POST | `/contact` | Kirim pesan kontak |
| POST | `/analytics/page-view` | Catat page view |

### Auth

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/admin/login` | Login admin → Bearer token |
| POST | `/admin/logout` | Revoke token |
| GET | `/admin/me` | Data admin aktif |

### Admin (Sanctum)

| Group | Endpoint |
|---|---|
| Overview | `GET /admin/overview`, `GET /admin/analytics-detail` |
| Profile | `GET/PUT /admin/profile` |
| Projects | `GET/POST /admin/projects`, `PUT/DELETE /admin/projects/{id}` |
| Skills | `GET/POST /admin/skills`, `PUT/DELETE /admin/skills/{id}` |
| Skill Categories | `POST /admin/skill-categories`, `DELETE /admin/skill-categories/{id}` |
| Certificates | CRUD `/admin/certificates` |
| Experiences | CRUD `/admin/experiences` |
| Educations | CRUD `/admin/educations` |
| Social Links | CRUD `/admin/social-links` |
| Media | `GET/POST /admin/media`, `DELETE /admin/media/{id}` |
| Messages | `GET /admin/messages`, `PATCH /admin/messages/{id}`, `DELETE /admin/messages/{id}` |
| Guided Tour | CRUD `/admin/guided-tour` |
| Settings | `GET/POST/PUT /admin/site-settings` |

> Total route API terdaftar: **58**.

---

## 6. Autentikasi & Keamanan

1. Admin login melalui `POST /api/v1/admin/login`.
2. Laravel memverifikasi password dengan `Hash::check`.
3. Sanctum membuat **personal access token**.
4. Frontend menyimpan token dan mengirim header:
   ```http
   Authorization: Bearer <token>
   ```
5. Route admin dilindungi middleware `auth:sanctum`.
6. Respons 401 otomatis menghapus token dan redirect ke `/admin/login`.

Catatan:
- `.env` tidak di-commit.
- `APP_KEY`, password database, dan `ADMIN_DEFAULT_PASSWORD` tidak boleh masuk repository.
- Contact form memakai validasi + honeypot anti-spam.

---

## 7. Media & Storage

- Upload disimpan di `storage/app/public`.
- URL publik menggunakan `/storage/...` melalui `php artisan storage:link`.
- Media library menyimpan metadata di tabel `media`.
- Format yang didukung mengikuti validasi backend (gambar/PDF).
- Pada hosting, pastikan `storage/` dan `bootstrap/cache/` writable.

---

## 8. Frontend: UI, Animasi & Design System

### Design
- Palet netral (slate/near-black/off-white) + aksen biru tunggal.
- Card solid, border 1px, shadow tipis.
- Mengurangi gradient/glassmorphism agar tampilan lebih editorial.

### Motion
- Framer Motion untuk reveal, stagger, modal, magnetic button, dan count-up.
- `ScrollDirectionProvider`:
  - Scroll ke bawah → elemen masuk dari bawah.
  - Scroll ke atas → elemen masuk dari atas.
- Animasi replay saat section kembali masuk viewport (`once: false`).
- Hero parallax + 3D tilt avatar.
- Section rail, scroll progress, scroll-to-top dengan progress ring.
- `prefers-reduced-motion` dihormati.

### Komponen penting
- `Reveal`, `Stagger`, `StaggerItem` — scroll reveal.
- `TiltCard` — 3D tilt.
- `CountUp` — animasi angka.
- `MagneticButton` — tombol magnetik.
- `SectionRail` — navigasi section desktop.
- `ScrollToTop` — tombol kembali ke atas.
- `Preloader` — intro sinematik sekali per sesi.
- `LoadingSkeleton` — skeleton loading data.
- `Footer` — footer publik.

---

## 9. SEO

- Meta title & description di `frontend/index.html`.
- Open Graph & Twitter Card.
- `theme-color` dan `color-scheme`.
- JSON-LD `Person`.
- Pengaturan SEO dinamis dari admin (`site_settings`).

---

## 10. Environment Variable Penting (Backend)

| Variable | Contoh | Fungsi |
|---|---|---|
| `APP_ENV` | `production` | Environment |
| `APP_DEBUG` | `false` | Debug (wajib false di produksi) |
| `APP_URL` | `https://domain.com` | URL aplikasi |
| `DB_CONNECTION` | `mysql` | Driver database |
| `DB_HOST` | `127.0.0.1` | Host database |
| `DB_DATABASE` | `personal_portfolio` | Nama database |
| `DB_USERNAME` | `user` | User database |
| `DB_PASSWORD` | `***` | Password database |
| `ADMIN_DEFAULT_PASSWORD` | `***` | Password akun admin saat seeder |
| `FILESYSTEM_DISK` | `local` | Disk default |
| `SESSION_DRIVER` | `database` | Session |

---

## 11. Deployment

Panduan lengkap ada di [`DEPLOYMENT.md`](DEPLOYMENT.md).

Ringkasan:
- Hosting harus mendukung **PHP 8.3+**, MySQL, Composer, dan cPanel.
- Frontend di-build menjadi static files.
- Backend Laravel diarahkan document root-nya ke `backend/public`.
- Untuk satu domain: copy hasil build frontend ke `backend/public` + SPA fallback route.
- SSL, permission storage, dan PHP upload limit perlu dikonfigurasi.

---

## 12. Dokumen Terkait

- [`PANDUAN.md`](PANDUAN.md) — instalasi & penggunaan.
- [`DEPLOYMENT.md`](DEPLOYMENT.md) — deploy cPanel.
- [`PROGRESS.md`](PROGRESS.md) — status pengerjaan.
- [`CHANGELOG.md`](CHANGELOG.md) — riwayat perubahan.
- [`porto.md`](porto.md) — PRD awal.
