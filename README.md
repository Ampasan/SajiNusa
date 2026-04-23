# SajiNusa

SajiNusa adalah web manajemen resep nusantara berbasis React, Express, dan MySQL.
Aplikasi ini memungkinkan pengguna menambah, melihat, memfilter, mengedit, dan menghapus resep (soft delete) dalam satu dashboard.

## Fitur

- Tambah resep baru (nama, kategori, kesulitan, bahan, langkah)
- Lihat daftar resep dari database
- Filter resep berdasarkan kategori dan kesulitan
- Pagination pada daftar resep
- Edit resep
- Hapus resep dengan soft delete

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MySQL

## Setup Backend

Masuk ke folder backend:

```bash
cd backend
```

Install dependency:

```bash
npm install
```


Jalankan server:

```bash
node index.js
```

## Setup Frontend

Masuk ke folder frontend:

```bash
cd frontend
```

Install dependency:

```bash
npm install
```

Jalankan frontend:

```bash
npm run dev
```

## Skema Database

```sql
CREATE TABLE resep (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(255) NOT NULL,
  kategori ENUM('Makanan', 'Minuman') NOT NULL,
  kesulitan ENUM('Mudah', 'Sedang', 'Sulit') NOT NULL,
  is_deleted BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE bahan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resep_id INT NOT NULL,
  nama_bahan VARCHAR(255) NOT NULL,
  FOREIGN KEY (resep_id) REFERENCES resep(id) ON DELETE CASCADE
);

CREATE TABLE langkah (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resep_id INT NOT NULL,
  deskripsi TEXT NOT NULL,
  urutan INT NOT NULL,
  FOREIGN KEY (resep_id) REFERENCES resep(id) ON DELETE CASCADE
);
```

## API Endpoint

Prefix endpoint: `/api/resep`

- `GET /` ambil semua resep aktif
- `POST /` tambah resep baru
- `PATCH /:id` update resep (boleh kirim field tertentu saja)
- `DELETE /:id` soft delete resep
