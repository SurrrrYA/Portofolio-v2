# Panduan Instalasi & Penggunaan: Personal Portfolio CMS

Dokumen ini menjelaskan cara menyiapkan, menjalankan, dan menggunakan aplikasi **Personal Portfolio CMS** di lingkungan lokal.

---

## 1. Prasyarat Sistem

Pastikan sudah terpasang:

| Kebutuhan | Versi |
|---|---|
| PHP | **8.3+** |
| Composer | >= 2.0 |
| Node.js | >= 18.x |
| npm | >= 9.x |
| MySQL / MariaDB | 8.x / 10.x |

Ekstensi PHP yang dibutuhkan Laravel:
`ctype`, `curl`, `dom`, `fileinfo`, `filter`, `hash`, `mbstring`, `openssl`, `pcre`, `pdo`, `pdo_mysql`, `session`, `tokenizer`, `xml`.

Jika memakai XAMPP, pastikan service **MySQL** berjalan di port `3306`.

---

## 2. Struktur Proyek

```text
Portofolio2/
├── backend/          # Laravel REST API
├── frontend/         # React SPA (public + admin)
├── dokumentasi/      # Panduan, arsitektur, deployment, progress
├── run-dev.bat       # Launcher CMD
├── run-dev.ps1       # Launcher PowerShell
└── README.md
```

---

## 3. Menjalankan Cepat (Satu Perintah)

Dari root proyek:

```cmd
run-dev.bat
```

Atau PowerShell:

```powershell
.\run-dev.ps1
```

Script akan membuka dua terminal:

- Backend: `http://127.0.0.1:8000`
- Frontend: `http://localhost:5173`

---

## 4. Menjalankan Manual

### 4.1 Backend Laravel

```powershell
cd backend
```

Buat/sesuaikan `.env`:

```env
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=personal_portfolio
DB_USERNAME=root
DB_PASSWORD=

ADMIN_DEFAULT_PASSWORD=passwordAdminAnda
```

Install dependency & siapkan database:

```powershell
composer install
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
```

Jalankan server:

```powershell
php artisan serve
```

Backend aktif di `http://127.0.0.1:8000`.

> `ADMIN_DEFAULT_PASSWORD` dipakai seeder untuk membuat akun admin. Jangan gunakan password default di produksi.

### 4.2 Frontend React

```powershell
cd frontend
npm install
npm run dev
```

Frontend aktif di `http://localhost:5173`.

Vite sudah dikonfigurasi mem-proxy `/api` dan `/storage` ke `http://127.0.0.1:8000`.

---

## 5. Login Admin

URL:

```text
http://localhost:5173/admin/login
```

Akun dari seeder:

| Email | Password |
|---|---|
| `admin@portfolio.local` | sesuai `ADMIN_DEFAULT_PASSWORD` di `.env` |
| `spratama029@gmail.com` | sesuai `ADMIN_DEFAULT_PASSWORD` di `.env` |

Catatan:
- Password default **tidak ditulis di dokumentasi publik**.
- Belum ada fitur ganti password di dashboard. Untuk mengganti password, gunakan `php artisan tinker`:

```powershell
cd backend
php artisan tinker
```

```php
$user = App\Models\User::where('email', 'admin@portfolio.local')->first();
$user->password = Hash::make('passwordBaruYangKuat');
$user->save();
```

---

## 6. Fitur & Penggunaan

### 6.1 Website Publik

- **Hero:** profil, typing roles, CTA, social links.
- **About:** bio, highlight, statistik.
- **Projects:** filter tech stack, kartu 3D, modal detail + galeri.
- **Skills:** kategori, level, progress bar, marquee.
- **Certificates:** preview dokumen & link verifikasi.
- **Experience:** filter Pekerjaan / Magang / Freelance / Organisasi.
- **Education:** riwayat akademis + IPK.
- **Contact:** form dengan validasi dan honeypot.
- **Guided Tour:** tombol panduan di kanan bawah.
- **Theme:** dark/light mode.
- **Navigasi:** navbar, section rail (desktop), scroll progress, scroll-to-top.
- **Animasi:** reveal replay, direction-aware, parallax, 3D tilt.

### 6.2 Admin Dashboard

Menu:
- Overview
- Profil
- Proyek
- Keahlian / Skills
- Sertifikat
- Pengalaman
- Pendidikan
- Social Links
- Media Library
- Pesan Kontak
- Guided Tour
- Pengaturan & SEO

---

## 7. Cara Menambah Proyek + Tech Stack

1. Masuk ke **Admin → Proyek**.
2. Klik **Tambah Proyek Baru** atau **Edit**.
3. Isi judul, slug, ringkasan, deskripsi.
4. Pada section **Tech Stack / Bahasa & Tools**:
   - Cari teknologi di kolom pencarian, atau
   - klik chip skill untuk memilih/menghapus.
5. Jika teknologi belum ada:
   - tulis nama di **Tambah teknologi baru**,
   - pilih kategori,
   - klik **Tambah**.
6. Simpan proyek.

Tech stack yang dipilih otomatis muncul:
- sebagai tag di card proyek,
- di detail modal,
- sebagai filter di section Projects publik.

> Tidak ada batas 6 bahasa lagi. Semua teknologi yang dipakai proyek akan muncul sebagai filter.

---

## 8. Cara Menambah Pengalaman Freelance

1. Masuk ke **Admin → Pengalaman**.
2. Klik **Tambah Pengalaman Baru** atau **Edit**.
3. Isi jabatan, perusahaan, tanggal, deskripsi.
4. Pada **Tipe Pengalaman**, pilih **Freelance**.
5. Simpan.

Filter publik akan otomatis menampilkan **Freelance** jika ada data dengan tipe tersebut.

Tipe yang didukung:
- `Work` → Pekerjaan
- `Internship` → Magang
- `Freelance` → Freelance
- `Organization` → Organisasi / Volunteer

---

## 9. Media & Upload

- Upload gambar proyek, avatar, sertifikat, atau CV melalui **Media Library** atau form terkait.
- File disimpan di `backend/storage/app/public`.
- Jika gambar tidak muncul:

```powershell
cd backend
php artisan storage:link
```

- Pastikan permission folder `storage/` dan `bootstrap/cache/` writable.

---

## 10. Verifikasi & Build

### Lint frontend
```powershell
cd frontend
npm run lint
```

### Build produksi
```powershell
cd frontend
npm run build
```

Hasil: `frontend/dist/`.

### Cek sintaks PHP
```powershell
cd backend
php -l app/Http/Controllers/Api/AdminController.php
```

---

## 11. Troubleshooting

### Frontend stuck di “Memuat Portofolio...”
- Pastikan MySQL berjalan di port `3306`.
- Pastikan backend aktif di `8000`.
- Axios memiliki timeout 8 detik; jika API gagal, frontend akan menampilkan fallback.
- Cek log Laravel: `backend/storage/logs/laravel.log`.

### Gambar tidak muncul
```powershell
cd backend
php artisan storage:link
```
Cek juga URL `/storage/...` dan permission folder.

### Login gagal
- Pastikan seeder sudah dijalankan.
- Cek email di tabel `users`.
- Reset password via `php artisan tinker` (lihat bagian 5).

### Port 5173/8000 sudah dipakai
- Tutup proses lama, atau
- Vite otomatis pindah port; Laravel bisa dijalankan dengan `php artisan serve --port=8001` (sesuaikan proxy Vite).

### Error 500 setelah deploy
- Set `APP_DEBUG=false`, cek `storage/logs/laravel.log`.
- Jalankan `php artisan config:clear` lalu `php artisan config:cache`.
- Pastikan `.env` production benar dan permission storage/cache.

---

## 12. Dokumen Terkait

- [`INFORMASI.md`](INFORMASI.md) — arsitektur, database, API.
- [`DEPLOYMENT.md`](DEPLOYMENT.md) — deploy cPanel/HyperCloudHost.
- [`PROGRESS.md`](PROGRESS.md) — status pengerjaan.
- [`CHANGELOG.md`](CHANGELOG.md) — riwayat perubahan.
- [`porto.md`](porto.md) — PRD awal.
