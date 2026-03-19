# Alur Penjelasan Express.js + Sequelize (Notes App)

Pendekatan terbaik untuk memahami materi ini adalah dengan gaya **Top-Down (Dari Server ke Fitur)** lalu diakhiri dengan **Pengujian (Testing API)**. Berikut adalah urutan materi yang disarankan:

## 1. Titik Awal: `index.js` (Jantung Aplikasi)
Mulailah dari file utama tempat aplikasi berjalan.
- **Yang dijelaskan:**
  - Proses inisialisasi Express (`const app = express()`).
  - Mengaktifkan middleware `app.use(express.json())` untuk membaca kiriman data berformat JSON (Ini nantinya berhubungan dengan materi Postman/REST Client).
  - Mengaktifkan CORS agar frontend bisa berkomunikasi dengan backend.
  - Route dasar (`app.get("/")`).
  - Koneksi database dengan `sequelize.sync()` yang disusul oleh berjalannya server di port (`app.listen()`).
- *Tips:* Biarkan baris penggunaan `noteRoutes` lewat sebentar. Cukup sebutkan: *"Ini adalah rute API kita yang nanti akan dibahas"*.

## 2. Setting Database: `config/database.js`
Setelah server bisa jalan, ketahui bahwa sebuah aplikasi butuh pangkalan data (database).
- **Yang dijelaskan:**
  - Pemakaian ORM **Sequelize** untuk mempermudah koneksi ke MySQL.
  - Praktik keamanan yang baik dengan menggunakan `dotenv` (tidak hard-code username/password DB).
  - `module.exports = sequelize` agar koneksi ini bisa dipinjam oleh file lain.

## 3. Desain Tabel Database: `schema/Note.js`
Database sudah konek, tapi isinya belum ada. Di tahap ini, pelajari cara mendesain tabel.
- **Yang dijelaskan:**
  - Fungsi `sequelize.define` untuk menciptakan rancangan tabel bernama `Note`.
  - Definisi setiap atribut seperti `judul` (`DataTypes.STRING`), `isi` (`DataTypes.TEXT`), dan `tanggal_dibuat` (`DataTypes.DATE`).
  - Constraint seperti `allowNull: false`.

*(Catatan: Sebutkan juga relasinya dengan folder `models/` yang berfungsi sebagai layer query)*

## 4. Layer Query: `models/noteModels.js`
Model berfungsi sebagai layer abstraksi query ke database.
- **Yang dijelaskan:**
  - Mengimpor Schema/Model dari `schema/Note.js`.
  - Fungsi-fungsi CRUD: `findAll`, `create`, `findById`, `updateById`, `deleteById`.
  - Masing-masing fungsi menggunakan method Sequelize ORM.

## 5. Logika Bisnis: `controllers/noteController.js`
Controller menghubungkan HTTP request dengan operasi model.
- **Yang dijelaskan:**
  - Mengimpor Model yang telah dibuat.
  - **`getAllNotes` (Read):** `noteModel.findAll()` mengambil seluruh data notes.
  - **`getNoteById` (Read):** `noteModel.findById(id)` mengambil satu note.
  - **`createNote` (Create):** `noteModel.create(req.body)` menyimpan data baru.
  - **`updateNote` (Update):** `noteModel.updateById(id, data)` memperbarui data.
  - **`deleteNote` (Delete):** `noteModel.deleteById(id)` menghapus data.
  - Pentingnya blok `try...catch` pada fungsi `async/await`.

## 6. Menyiapkan Gerbang API: `routes/noteRoutes.js`
Menghubungkan fungsi Controller agar bisa dipanggil lewat URL.
- **Yang dijelaskan:**
  - Definisi `express.Router()`.
  - Relasi HTTP Method dengan fungsi Controller (`GET /` → `getAllNotes`, `POST /` → `createNote`, dll).
  - Router ini menempel *(mounted)* pada path `/api/v1/notes` di `index.js`.

## 7. Pembuktian / Pengujian API: File `api.rest`
Kode tak asyik kalau tak dibuktikan nyala.
- **Yang dijelaskan:**
  - Ekstensi *REST Client* di VSCode atau tools seperti Postman digunakan untuk mengetes API.
  - Tunjukkan `GET /` untuk health check.
  - Lakukan `GET /api/v1/notes` untuk melihat data.
  - Lakukan `POST /api/v1/notes` dengan *body* JSON untuk menambah catatan.
  - Lakukan `PUT /api/v1/notes/:id` untuk update catatan.
  - Lakukan `DELETE /api/v1/notes/:id` untuk hapus catatan.

---
