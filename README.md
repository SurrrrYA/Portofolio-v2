# Personal Portfolio CMS

Website portofolio pribadi modern dengan **Admin Dashboard** untuk mengelola seluruh konten secara dinamis tanpa mengubah source code.

Dibangun dengan arsitektur **React SPA (Frontend)** + **Laravel REST API (Backend)** + **MySQL**.

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router DOM 7 |
| Animasi | Framer Motion 14, CSS transitions/keyframes |
| UI & Icon | Lucide React |
| HTTP Client | Axios |
| Grafik Admin | Recharts |
| Guided Tour | Driver.js |
| Backend | Laravel 13, PHP 8.3+ |
| Autentikasi | Laravel Sanctum 4 (Bearer Token) |
| Database | MySQL / MariaDB |
| Penyimpanan Media | Laravel Storage (public disk) |

---

## Fitur Utama

### Public Portfolio
- Hero dengan typing animation, avatar interaktif, dan CTA.
- About, Projects, Skills, Certificates, Experience, Education, Contact.
- Filter project berdasarkan tech stack (semua bahasa/tools yang dipakai).
- Filter pengalaman: Pekerjaan, Magang, Freelance, Organisasi (dinamis).
- Dark / Light mode.
- Interactive guided tour (Driver.js).
- Animasi scroll yang replay, direction-aware, dan parallax.
- Responsive desktop & mobile.
- SEO meta, Open Graph, Twitter Card, dan JSON-LD.

### Admin Dashboard
- Login token-based (Laravel Sanctum).
- Overview statistik & grafik analytics (Recharts).
- CRUD Profile, Projects, Skills, Certificates, Experiences, Educations, Social Links.
- **Project Tech Stack:** pilih dari master skills, cari, atau tambah teknologi baru langsung dari form project.
- **Experience Type:** Work, Internship, Freelance, Organization.
- Media Library (upload gambar & dokumen).
- Message Center (pesan dari contact form).
- Guided Tour Manager.
- Website & SEO Settings.

---

## Struktur Proyek

```text
Portofolio2/
├── backend/          # Laravel REST API
├── frontend/         # React SPA (public + admin)
├── dokumentasi/      # PRD, panduan, arsitektur, progress, deployment
├── run-dev.bat       # Launcher development Windows (CMD)
├── run-dev.ps1       # Launcher development Windows (PowerShell)
└── README.md
```

---

## Menjalankan Secara Lokal

### Cara cepat
```cmd
run-dev.bat
```

Atau PowerShell:
```powershell
.\run-dev.ps1
```

Frontend: `http://localhost:5173`  
Backend API: `http://127.0.0.1:8000/api/v1`

### Manual
Backend:
```powershell
cd backend
composer install
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

Frontend:
```powershell
cd frontend
npm install
npm run dev
```

---

## Login Admin

- URL: `http://localhost:5173/admin/login`
- Email seeder: `admin@portfolio.local` atau `spratama029@gmail.com`
- Password: nilai `ADMIN_DEFAULT_PASSWORD` di `backend/.env`

> Jangan commit file `.env`. Ganti password default sebelum deploy.

---

## Dokumentasi

- [Panduan Instalasi & Penggunaan](dokumentasi/PANDUAN.md)
- [Informasi Arsitektur & API](dokumentasi/INFORMASI.md)
- [Panduan Deployment cPanel](dokumentasi/DEPLOYMENT.md)
- [Log Progress](dokumentasi/PROGRESS.md)
- [Changelog](dokumentasi/CHANGELOG.md)
- [PRD Awal](dokumentasi/porto.md)

---

## Build Produksi

```powershell
cd frontend
npm run build
```

Hasil build ada di `frontend/dist/`. Untuk deployment, lihat [`dokumentasi/DEPLOYMENT.md`](dokumentasi/DEPLOYMENT.md).
