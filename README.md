# DapurKita — Aplikasi Berbagi Resep Makanan

**DapurKita** adalah aplikasi web sederhana untuk melihat, mencari berdasarkan kategori, menambah, mengubah, dan menghapus resep masakan. Pada tugas Bab 10 ini, backend aplikasi menggunakan **NestJS**, **Prisma ORM**, dan basis data **PostgreSQL** agar data resep tersimpan secara permanen.

## Anggota Kelompok (Rongawi)

- Chrisando Maramba Palinggi — 103022400010
- Rangga Luthfiendi — 103022400021
- Ahmad Fadhil — 103022400027
- Muhammad Rizqie Sufiawan — 103022400069
- Zikry Thufadilah — 103022400080
- Filbert Deven Gavrila — 103022400112

## Daftar Endpoint REST API

- `GET /recipes` — Mengambil semua daftar resep (mendukung filter `?category=...`)
- `GET /recipes/count` — Menghitung jumlah total resep di basis data
- `GET /recipes/:id` — Mengambil detail satu resep berdasarkan ID
- `POST /recipes` — Menambahkan resep baru
- `PATCH /recipes/:id` — Memperbarui data resep berdasarkan ID
- `DELETE /recipes/:id` — Menghapus resep berdasarkan ID

## Cara Menjalankan

1. Buat database PostgreSQL bernama `dapurkita_db` dan sesuaikan `DATABASE_URL` pada file `.env`.
2. Jalankan migrasi Prisma:
   ```bash
   npx prisma migrate dev --name init_recipes
   ```
3. Jalankan server:
   ```bash
   npm run build
   npm run start
   ```
4. Buka `http://localhost:3000/index.html` di browser.

---

## Screenshot Tahapan & Tampilan (Desktop & Mobile)

### 1. Tahap Migrasi Prisma & Tabel PostgreSQL
![Migrasi Prisma dan Tabel PostgreSQL](docs/screenshots/w10/00_tahapan_prisma_postgresql.png)

### 2. Tampilan Desktop — Beranda
![Desktop Beranda](docs/screenshots/w10/01_desktop_beranda.png)

### 3. Tampilan Desktop — Filter Kategori Resep
![Desktop Filter Kategori](docs/screenshots/w10/02_desktop_filter_kategori.png)

### 4. Tampilan Desktop — Detail Resep
![Desktop Detail Resep](docs/screenshots/w10/03_desktop_detail.png)

### 5. Tampilan Desktop — Menu Saya (Daftar Resep)
![Desktop Menu Saya](docs/screenshots/w10/04_desktop_menu_saya.png)

### 6. Tampilan Desktop — Form Tambah / Edit Resep
![Desktop Form Resep](docs/screenshots/w10/05_desktop_form_resep.png)

### 7. Tampilan Mobile — Beranda
![Mobile Beranda](docs/screenshots/w10/06_mobile_beranda.png)

### 8. Tampilan Mobile — Menu Saya
![Mobile Menu Saya](docs/screenshots/w10/07_mobile_menu_saya.png)
