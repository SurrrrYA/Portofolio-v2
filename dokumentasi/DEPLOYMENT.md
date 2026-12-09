# Panduan Deployment: Personal Portfolio CMS

Panduan deploy ke hosting berbasis **cPanel** (contoh: HyperCloudHost Cloud Small, LiteSpeed, PHP 8.3+, MySQL).

---

## 1. Kebutuhan Hosting

| Kebutuhan | Wajib |
|---|---|
| PHP | **8.3+** |
| Ekstensi PHP | `pdo_mysql`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `fileinfo`, `curl` |
| Database | MySQL / MariaDB |
| Composer | Tersedia via terminal/cPanel |
| cPanel | Ya |
| SSL | Ya (AutoSSL/Let's Encrypt) |
| Storage | Minimal 2 GB; 4 GB disarankan |

Contoh paket yang cukup: **HyperCloudHost Cloud Small** (2 core, 5 GB RAM, 4 GB SSD, cPanel, PHP, MySQL, Composer, terminal).

> Resource 5 GB RAM/2 core lebih dari cukup untuk portfolio ini. Yang paling penting adalah **PHP 8.3+** dan **MySQL**.

---

## 2. Pilihan Topologi

### Opsi A — Satu domain/subdomain (direkomendasikan)

Seluruh aplikasi dilayani dari satu domain:

```text
https://portfolio.domain.com/
├── /                → React SPA (public)
├── /admin/*         → React SPA (admin)
├── /api/v1/*        → Laravel API
└── /storage/*       → file upload
```

- Document root diarahkan ke `backend/public`.
- Hasil build React (`frontend/dist`) dicopy ke `backend/public`.
- Tidak ada masalah CORS.
- URL `/api/v1` dan `/storage` langsung bekerja.

Kelemahan: hasil build frontend bercampur dengan `backend/public`. Ini normal untuk SPA + Laravel pada satu domain.

### Opsi B — Frontend statis + API subdomain

```text
https://domain.com          → frontend static
https://api.domain.com      → Laravel API
```

Kelebihan: pemisahan jelas.  
Kekurangan:
- Perlu mengubah `baseURL` Axios menjadi `VITE_API_URL`.
- URL media `/storage/...` harus diarahkan ke domain API.
- Perlu konfigurasi CORS.
- Lebih banyak titik kesalahan.

Untuk aplikasi ini, **Opsi A lebih aman**.

---

## 3. Persiapan Build Frontend

Di komputer lokal:

```powershell
cd frontend
npm install
npm run build
```

Hasil ada di `frontend/dist/`:

```text
dist/
├── index.html
└── assets/
```

---

## 4. Upload Backend

1. Upload folder `backend/` ke hosting, misalnya:
   ```text
   /home/USERNAME/portfolio/backend
   ```
2. Jangan upload:
   - `node_modules/`
   - `frontend/dist/` (kecuali akan dicopy)
   - file `.env` lokal
3. Copy hasil build frontend ke `backend/public/`:
   ```text
   backend/public/
   ├── index.html
   ├── assets/
   ├── index.php        # Laravel
   ├── .htaccess
   └── storage/        # symlink
   ```

---

## 5. Atur Domain & Document Root

Di cPanel:

1. Buat **subdomain** (misal `portfolio.domain.com`) atau **addon domain**.
2. Set **Document Root** ke:
   ```text
   /home/USERNAME/portfolio/backend/public
   ```
3. Pastikan domain memakai **PHP 8.3+**:
   - cPanel → **MultiPHP Manager** / **Select PHP Version**.
   - Pilih PHP 8.3 atau 8.4.
4. Aktifkan SSL (AutoSSL).

> Jangan gunakan `php artisan serve` di hosting. LiteSpeed/Apache yang melayani aplikasi.

---

## 6. Konfigurasi `.env` Production

Buat `.env` di `backend/` (bukan hasil commit):

```env
APP_NAME="Personal Portfolio"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://portfolio.domain.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nama_database
DB_USERNAME=user_database
DB_PASSWORD=password_database

FILESYSTEM_DISK=local
SESSION_DRIVER=database
QUEUE_CONNECTION=database
CACHE_STORE=database

ADMIN_DEFAULT_PASSWORD=passwordAdminYangKuat
```

Lalu:

```bash
php artisan key:generate --force
```

Jika `.env` menampilkan `APP_KEY` kosong, jangan deploy sebelum key dibuat.

---

## 7. Install Dependency & Migrasi

Buka **cPanel Terminal** atau SSH:

```bash
cd ~/portfolio/backend

composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan db:seed --force
php artisan storage:link
```

Catatan:
- `--force` diperlukan karena `APP_ENV=production`.
- Seeder membuat akun admin berdasarkan `ADMIN_DEFAULT_PASSWORD`.
- Jangan jalankan seeder ulang jika sudah ada data, karena beberapa seeder memakai `create()` dan bisa menduplikasi konten.

---

## 8. Permission

```bash
chmod -R 775 storage
chmod -R 775 bootstrap/cache
```

Jika hosting tidak mengizinkan `chmod`, atur lewat File Manager:
- `storage/` → writable
- `bootstrap/cache/` → writable

---

## 9. SPA Fallback (Penting)

React memakai `BrowserRouter`. Request seperti `/admin/login` harus tetap membuka `index.html`.

Tambahkan route fallback di `backend/routes/web.php`, **setelah** route lain:

```php
use Illuminate\Support\Facades\Route;

Route::get('/{any?}', function () {
    $index = public_path('index.html');

    abort_unless(file_exists($index), 404);

    return response()->file($index);
})->where('any', '^(?!api|storage|assets|build|up|favicon).*$');
```

Pastikan:
- `/api/*` tetap ditangani Laravel.
- `/storage/*` tetap dilayani file storage.
- `/assets/*` dilayani file statis.
- `/admin/login` mengembalikan `index.html`.

Uji:

```text
https://portfolio.domain.com/
https://portfolio.domain.com/admin/login
https://portfolio.domain.com/api/v1/profile
https://portfolio.domain.com/storage/media/ardiansyah_avatar.jpg
```

---

## 10. Optimasi Produksi

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Jika mengubah `.env` atau route:

```bash
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
```

---

## 11. Pengaturan PHP di cPanel

Sesuaikan untuk upload media:

```ini
upload_max_filesize = 64M
post_max_size = 128M
memory_limit = 256M
max_execution_time = 120
```

Bisa diatur lewat:
- cPanel → **MultiPHP INI Editor**, atau
- **Select PHP Version → Options**.

---

## 12. Checklist Go-Live

- [ ] PHP 8.3+ aktif untuk domain
- [ ] MySQL database & user dibuat
- [ ] `.env` production benar
- [ ] `APP_KEY` terisi
- [ ] `APP_DEBUG=false`
- [ ] `composer install --no-dev` sukses
- [ ] `php artisan migrate --force` sukses
- [ ] seeder admin sukses
- [ ] `php artisan storage:link` sukses
- [ ] `storage/` & `bootstrap/cache/` writable
- [ ] frontend `dist` sudah dicopy ke `backend/public`
- [ ] SPA fallback route aktif
- [ ] `/api/v1/profile` merespons JSON
- [ ] `/admin/login` bisa dibuka
- [ ] login admin berhasil
- [ ] upload media berhasil
- [ ] SSL aktif
- [ ] halaman publik & admin dites di mobile

---

## 13. Troubleshooting Deployment

### 403 / 404 di halaman admin
- Cek document root mengarah ke `backend/public`.
- Cek SPA fallback route.
- Cek `.htaccess` Laravel tidak tertimpa.

### 500 Internal Server Error
```bash
tail -n 100 storage/logs/laravel.log
```
- Pastikan `APP_KEY` ada.
- Pastikan permission storage/cache.
- Jalankan `php artisan config:clear`.

### Gambar tidak muncul
```bash
php artisan storage:link
```
- Pastikan symlink `public/storage` ada.
- Cek permission `storage/app/public`.

### API 404
- Pastikan `APP_URL` benar.
- Cek route: `php artisan route:list`.
- Pastikan SPA fallback tidak menangkap `/api/*`.

### Login gagal setelah deploy
- Pastikan seeder dijalankan dengan `ADMIN_DEFAULT_PASSWORD` production.
- Reset password via tinker:
  ```bash
  php artisan tinker
  ```
  ```php
  $user = App\Models\User::where('email', 'admin@portfolio.local')->first();
  $user->password = Hash::make('passwordBaru');
  $user->save();
  ```

### Queue & email
- Aplikasi saat ini tidak membutuhkan queue worker.
- Contact form menyimpan pesan ke database, bukan mengirim email.
- Jika nanti menambahkan email notification, konfigurasikan SMTP dan queue worker/cron.

---

## 14. Backup

- Aktifkan backup mingguan dari hosting.
- Backup rutin:
  - database MySQL,
  - folder `storage/app/public`,
  - file `.env`.
- Jangan simpan backup berisi `.env` di repository publik.
