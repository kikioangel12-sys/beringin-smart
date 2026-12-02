# 🌳 Beringin Smart

**Beringin Smart** adalah aplikasi pelaporan fasilitas dan lingkungan sekolah yang membantu siswa menyampaikan laporan kerusakan atau permasalahan di lingkungan sekolah. Petugas dapat melihat laporan dan memperbarui status penanganannya.

## ✨ Fitur Utama

- Registrasi dan login pengguna.
- Autentikasi menggunakan token.
- Hak akses berdasarkan role pengguna (Siswa dan Petugas).
- Siswa dapat membuat dan melihat laporan.
- Petugas dapat melihat laporan yang masuk.
- Petugas dapat memperbarui status laporan.
- Pencarian dan filter laporan.
- Detail informasi laporan.

## 🛠️ Teknologi yang Digunakan

### Frontend
- React
- Ionic
- TypeScript
- Vite
- Axios

### Backend
- Laravel
- PHP
- MySQL
- Laravel Sanctum

## 📁 Struktur Folder

```text
beringin-smart-github/
├── beringin-backend/   # Backend Laravel
├── beringin-smart/     # Frontend React/Ionic
└── README.md           # Dokumentasi proyek
```

## ⚙️ Cara Menjalankan Backend

1. Masuk ke folder `beringin-backend`.
2. Jalankan `composer install`.
3. Salin `.env.example` menjadi `.env`.
4. Atur konfigurasi database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=beringin
DB_USERNAME=root
DB_PASSWORD=
```

5. Jalankan `php artisan key:generate`.
6. Jalankan `php artisan migrate`.
7. Jalankan `php artisan serve`.

Backend berjalan di `http://127.0.0.1:8000`.

## 💻 Cara Menjalankan Frontend

1. Buka terminal baru.
2. Masuk ke folder `beringin-smart`.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.

Frontend biasanya berjalan di `http://localhost:5173`.

## 📌 Status Proyek

Proyek telah berhasil diintegrasikan dan diuji, meliputi proses login, pengiriman laporan, serta pembaruan status laporan oleh petugas.

---

**Beringin Smart — Mewujudkan lingkungan sekolah yang lebih baik.** 🌱