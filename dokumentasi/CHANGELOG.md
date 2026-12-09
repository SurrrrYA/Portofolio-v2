# Changelog

Semua perubahan penting pada **Personal Portfolio CMS** dicatat di sini.

Format mengikuti milestone/commit. Tanggal menggunakan format `YYYY-MM-DD`.

---

## 2026-12-09 — `0188ee9`

### Added
- **Project Tech Stack manager** di Admin → Projects:
  - multi-select skill/teknologi,
  - pencarian teknologi,
  - quick-add teknologi baru beserta kategori,
  - chip untuk menampilkan dan menghapus pilihan.
- Tipe pengalaman **Freelance** di admin.
- Filter pengalaman publik dinamis:
  - Pekerjaan, Magang, Freelance, Organisasi.
- Validasi backend `skill_ids.*` (`integer|exists:skills,id`).

### Changed
- Filter proyek publik tidak lagi dibatasi 6 kategori.
- Data pengalaman freelance lama diubah dari `Work` → `Freelance`.
- Seeder `DatabaseSeeder` memakai tipe `Freelance` untuk entri freelance.
- Membersihkan karakter `&#10;` pada teks responsibilities pengalaman.

---

## 2026-12-09 — `dc2b9d5`

### Added
- Section rail desktop dengan indikator section aktif.
- Floating scroll-to-top dengan progress ring.
- Footer publik baru (navigasi, sosial, CTA, back-to-top).
- Skeleton loading.
- SEO: Open Graph, Twitter Card, JSON-LD, `theme-color`, `color-scheme`.

### Changed
- Menghapus gradient warna-warni dan glow berlebihan.
- Hero name memakai warna solid dengan satu kata beraksen biru.
- Aurora 4 warna diganti ambient glow biru + dot grid.
- Scroll progress, skill bar, timeline, dan underline section menjadi solid.
- Menghapus card shine sweep, button shine sweep, dan spotlight gradient.
- Card dibuat solid (mengurangi glassmorphism).
- Ikon statistik diseragamkan.
- `Sparkles` diganti `Code2` pada hero typing.

---

## 2026-11-26 — `7606ad6`

### Added
- Scroll animation **replay** ketika elemen keluar lalu masuk viewport kembali.
- `ScrollDirectionProvider` untuk reveal berdasarkan arah scroll.
- Hero parallax (teks & avatar).
- Replay untuk count-up dan skill bar.
- Section heading underline pulse.
- Axios timeout 8 detik untuk mencegah loading macet.

### Changed
- `viewport` default berubah dari `once: true` menjadi replayable.
- `Stagger`/`StaggerItem` mengikuti arah scroll.
- Project card dan experience card replay dengan stagger.

---

## 2026-11-26 — `e462bde`

### Added
- Cinematic preloader (sekali per sesi).
- Aurora background + particle.
- Cursor glow.
- Scroll progress bar.
- Hero 3D tilt avatar, rotating rings, floating badges, magnetic CTA.
- Tilt card, count-up, tech marquee.
- Timeline draw animation.
- Modal spring + gallery transition.
- Contact success checkmark + particle burst.
- Reduced-motion support.
- Replayable reveal components.

### Changed
- Hero name memakai gradient shimmer (kemudian diganti solid pada `dc2b9d5`).
- `MotionConfig` ditambahkan di root aplikasi.

---

## 2026-11-23 — `81825ea` Initial commit

### Added
- Struktur proyek Laravel + React.
- 15 tabel portfolio + tabel pendukung.
- REST API `/api/v1` dengan Sanctum.
- Public portfolio & admin dashboard.
- Seeder data awal.
- `.gitignore` root + backend.
- Dokumentasi awal.
- Git remote `SurrrrYA/Portofolio-v2`.

### Security
- `.env`, database SQLite, media upload, dan file pribadi dikecualikan dari Git.
- Password admin default dipindah ke `ADMIN_DEFAULT_PASSWORD`.
- Kredensial default dihapus dari UI dan dokumentasi publik.
- Login page tidak lagi menampilkan demo password.

---

## Rencana Berikutnya (Unreleased)

- Ganti password admin dari dashboard.
- Code splitting route admin.
- Email notification untuk contact form.
- Sitemap/robots dinamis.
- Automated tests.
- CI/CD deployment.
