# Fullstack Notes Application (Express.js + MySQL + Vanilla JS)

Aplikasi Notes ini merupakan aplikasi berbasis fullstack yang berjalan secara lokal. Frontend dari aplikasi ini menggunakan kombinasi dari HTML, CSS (Vanilla), dan JS (Vanilla) dengan UI/UX yang modern, premium, dan responsive glassmorphism. Backend dibuat menggunakan Express.js serta Sequelize ORM untuk berinteraksi dengan database MySQL lokal.

## 🚀 Persiapan Menjalankan Aplikasi

Pastikan di perangkat Anda ter-install:
1. Node.js
2. MySQL (contoh: melalui XAMPP atau Workbench)

### 1. Konfigurasi Database Lokal
1. Buka MySQL / phpMyAdmin.
2. Buat database baru bernama `notes_db`.
3. Anda dapat melakukan import skema dari file `database/notes_db.sql` atau cukup biarkan Sequelize membuatkan tabel "notes" secara otomatis saat backend dijalankan.

### 2. Menjalankan Backend
Buka terminal dan arahkan ke direktori `backend/`:
```bash
cd backend
npm install
npm run dev
```
Backend akan berjalan pada `http://localhost:3000`. Jika muncul pesan "Database connected and synced", maka koneksi database telah sukses.

### 3. Menjalankan Frontend
Arahkan browser Anda, atau gunakan Live Server untuk membuka file `index.html` yang terdapat di folder `frontend/`.  
Contoh path lokal: `file:///f:/TCC/pert 2/tugas_2_praktikum/frontend/index.html`

Aplikasi web siap digunakan!

---

## 🗄️ Panduan Migrasi Database ke Cloud SQL / VM

Terdapat file `database/notes_db.sql` yang berisi struktur dan contoh data. Anda dapat menggunakannya untuk melakukan migrasi ke MySQL di Virtual Machine (VM) atau ke layanan seperti Cloud SQL.

### Opsi A: Migrasi ke Cloud SQL (GCP/AWS/Azure)
1. Buat instance database Cloud SQL pilihan Anda di platform provider cloud.
2. Dalam dashboard Cloud SQL, buat database baru dengan nama `notes_db`.
3. Buka konfigurasi koneksi provider, lalu ekspor string host IP, username, dan password.
4. Gunakan terminal untuk import file `.sql` menggunakan perintah MySQL client, atau import melalui dashboard web provider.
   Contoh perintah import:
   ```bash
   mysql -h [IP_CLOUD_SQL] -u [USERNAME] -p notes_db < notes_db.sql
   ```
5. Buka `backend/config/database.js` pada project ini dan ubah parameter `host`, `user`, dan `password` menyesuaikan Cloud SQL Anda.

### Opsi B: Migrasi ke MySQL pada Virtual Machine (VM)
1. Akses VM Anda melalui SSH.
2. Pastikan MySQL Server sudah terinstall di dalam OS VM (`sudo apt install mysql-server`).
3. Login ke MySQL root via terminal VM (`sudo mysql -u root -p`), lalu jalankan pembuatan database:
   ```sql
   CREATE DATABASE notes_db;
   ```
4. Pindahkan file `.sql` ke dalam VM via SCP:
   ```bash
   scp database/notes_db.sql user@IP_VM:/home/user/
   ```
5. Di terminal VM, import file `.sql` tersebut ke database.
   ```bash
   mysql -u root -p notes_db < notes_db.sql
   ```
6. Ganti URL host MySQL lokal pada konfigurasi di `backend/config/database.js` menjadi `IP Public VM` Anda.

---

## ☁️ Panduan Deploy Frontend ke Virtual Machine (VM) [Bonus]
1. Install Web Server di VM seperti Nginx atau Apache (contoh: Nginx).
   ```bash
   sudo apt install nginx
   ```
2. Jalankan Nginx (`sudo systemctl start nginx`).
3. Upload isi dari folder `frontend/` lokal Anda ke direktori web server VM `/var/www/html/` melalui SCP:
   ```bash
   scp -r frontend/* user@IP_VM:/var/www/html/
   ```
4. Pastikan Backend juga sudah berjalan di VM (atau tetap berjalan lokal tapi dengan IP yang bisa digapai) dan URL `API_URL` di `frontend/app.js` telah disesuaikan agar menunjuk ke IP Public Backend Anda.
5. Akses IP Publik VM Anda melalui browser (`http://IP_PUBLIC_VM`). UI Frontend kini dapat diakses secara real-time dari seluruh jaring.

---

## ⚡ Pengujian API dengan Postman
Anda juga bisa melakukan testing endpoint Backend yang telah berjalan (`http://localhost:3000`).
*   **GET** `/api/notes` - Memperoleh daftar seluruh notes
*   **POST** `/api/notes` - Membuat note baru dengan Body JSON:
        `{ "judul": "Judul Note", "isi": "Isi note..." }`
*   **PUT** `/api/notes/:id` - Memperbarui judul dan isi note
*   **DELETE** `/api/notes/:id` - Menghapus catatan berdasarkan ID
