# DapurKita — Aplikasi Berbagi Resep Makanan

Aplikasi web untuk berbagi, mencari, dan mengelola resep makanan. Dibangun menggunakan **HTML, CSS, JavaScript** pada frontend serta **NestJS + PostgreSQL + Prisma ORM** pada backend.

## Fitur Utama
- Menampilkan daftar resep komunitas beserta pencarian (*debounced*) dan filter kategori.
- Melihat detail resep (deskripsi, daftar bahan, dan langkah pengerjaan).
- Menambah, mengedit, dan menghapus resep melalui halaman **Menu Saya**.
- Unit testing fungsi logika frontend menggunakan **Vitest**.

## Cara Menjalankan Proyek
```bash
npm install
npm run start:dev
```

Menjalankan unit test:
```bash
npm test
```

---

## Tugas 12 — Testing & Optimisasi Performa

### 1. Fungsi JavaScript Murni & Kontrak Fungsi (`js/utils.js`)
1. **`validasiFormResep(data)`**
2. **`filterResep(daftarResep, kataKunci, kategori)`**
3. **`parseDaftarBaris(teks)`**

### 2. Hasil Unit Test
Pengujian di `tests/utils.test.js` menggunakan **Vitest** dengan pola **Arrange - Act - Assert** (3 test case per fungsi: *happy path*, *edge case*, dan *input tidak valid*).

![Hasil Unit Test](docs/screenshots/w12/hasil%20test.png)

### 3. Optimisasi Performa & Perbandingan Audit Lighthouse

**Optimisasi yang diterapkan:**
1. **Optimisasi Gambar (`loading="lazy"`, `decoding="async"`, `width="400" height="250"`):** Menunda pemuatan gambar di luar layar awal dan menetapkan dimensi eksplisit.
2. **Debouncing Input Pencarian (`debounce` 300ms) + Client-side Caching:** Menambahkan kolom pencarian `#cari-resep` dengan jeda 300ms agar proses filter dan render DOM tidak dieksekusi di setiap ketikan huruf, serta menyimpan data resep di memori (`semuaResepCache`) untuk menghindari fetch berulang saat memfilter.


**Perbandingan Skor Lighthouse (Halaman Utama):**

#### Lighthouse Sebelum Optimisasi
![Lighthouse Sebelum Optimisasi](docs/screenshots/w12/lighthouse%20before%20optimization.png)

#### Lighthouse Sesudah Optimisasi
![Lighthouse Sesudah Optimisasi](docs/screenshots/w12/lighthouse%20after.png)

**Penjelasan:**
Penambahan dimensi eksplisit (`width`/`height`) dan *lazy loading* mengurangi beban unduh awal halaman dan menjaga tata letak tetap stabil. Juga *debouncing* (300ms) dan caching data resep di klien, beban eksekusi *main thread* serta request berlebih berkurang sehingga skor performa meningkat dari **79 menjadi 100**.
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
