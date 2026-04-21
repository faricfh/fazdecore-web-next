# FazDecore API — Dokumentasi Lengkap

**Base URL:** `http://localhost:8000` (sesuaikan dengan environment)
**Prefix semua endpoint:** `/api`
**Content-Type:** `application/json` untuk body JSON, `multipart/form-data` untuk upload file

---

## Konvensi Umum

### Autentikasi
Endpoint yang membutuhkan auth wajib menyertakan header:
```
Authorization: Bearer <jwt-token>
```

### Format Response Sukses (single)
```json
{
  "status": true,
  "message": "...",
  "data": { }
}
```

### Format Response Sukses (collection / paginasi)
```json
{
  "data": [ ],
  "links": {
    "first": "http://localhost:8000/api/produk?page=1",
    "last": "http://localhost:8000/api/produk?page=5",
    "prev": null,
    "next": "http://localhost:8000/api/produk?page=2"
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 5,
    "per_page": 10,
    "to": 10,
    "total": 48
  }
}
```

### Format Response Error
```json
{
  "status": false,
  "message": "Pesan error"
}
```

### Format Error Validasi (422)
```json
{
  "message": "The nama field is required.",
  "errors": {
    "nama": ["The nama field is required."]
  }
}
```

### Query Parameter Umum
| Parameter | Tipe | Keterangan |
|-----------|------|------------|
| `perPage` | integer | Jumlah data per halaman (default 10) |
| `all` | boolean | Jika `true`, kembalikan semua data tanpa paginasi |
| `sort` | string | Nama kolom untuk sorting. Prefix `-` untuk desc. Contoh: `sort=-created_at` |

---

## ADMIN DASHBOARD

### Data Dashboard
```
GET /api/admin/dashboard
```
> Auth.

**Query Parameter:**

| Parameter | Tipe | Wajib | Keterangan |
|-----------|------|-------|------------|
| `bulan` | integer | Tidak | Bulan 1–12. Default: bulan saat ini |
| `tahun` | integer | Tidak | Tahun. Default: tahun saat ini |

**Response 200:**
```json
{
  "status": true,
  "message": "Data dashboard berhasil diambil",
  "data": {
    "stats": {
      "total_produk": 12,
      "total_paket": 5,
      "total_pelanggan": 48,
      "total_testimoni": 30,
      "total_komentar": 15,
      "total_jadwal_terpesan": 7
    },
    "jadwal_bulan_ini": [
      {
        "id": 1,
        "tanggal": "2026-03-15",
        "status": "terpesan",
        "catatan": "Wedding outdoor"
      }
    ],
    "testimoni_terbaru": [
      {
        "id": 10,
        "nama_klien": "Budi Santoso",
        "foto_klien": null,
        "url_foto_klien": null,
        "rating": 5,
        "pesan": "Dekorasi sangat indah!",
        "acara": "Pernikahan",
        "tanggal_acara": "2026-03-10",
        "is_featured": false,
        "is_published": true,
        "created_at": "2026-03-10T12:00:00.000000Z"
      }
    ],
    "komentar_terbaru": [
      {
        "id": 20,
        "nama": "Siti Rahma",
        "uraian": "Apakah tersedia untuk acara di luar Bandung?",
        "nama_produk": "Dekorasi Akad Minimalis",
        "rating": 4
      }
    ]
  }
}
```

**Keterangan field:**

| Field | Keterangan |
|-------|------------|
| `stats.total_jadwal_terpesan` | Jadwal dengan `status = terpesan` pada bulan & tahun yang dipilih |
| `jadwal_bulan_ini` | Maks 20 item, semua status, filter bulan & tahun |
| `testimoni_terbaru` | 5 item terbaru, urut `id` desc |
| `komentar_terbaru` | 5 item terbaru, urut `id` desc |

---

## AUTH

### Login
```
POST /api/auth/login
```
> Tidak membutuhkan auth. Rate limit: ketat (throttle:login).

**Request Body:**
```json
{
  "username": "admin",
  "password": "rahasia123"
}
```

**Response 200:**
```json
{
  "status": true,
  "message": "Login berhasil",
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
    "token_type": "bearer",
    "expires_in": 3600
  }
}
```

**Response 401:**
```json
{
  "status": false,
  "message": "Username atau password salah"
}
```

---

### Logout
```
POST /api/auth/logout
```
> Membutuhkan auth.

**Response 200:**
```json
{
  "status": true,
  "message": "Logout berhasil"
}
```

---

## USER

> Semua endpoint user membutuhkan auth.

### Daftar User
```
GET /api/user
```

**Query:** `search`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "nama": "Administrator",
      "username": "admin",
      "id_user_role": 1
    }
  ]
}
```

---

### Detail User
```
GET /api/user/{id}
```

**Response 200:**
```json
{
  "status": true,
  "message": "User berhasil diambil",
  "data": {
    "id": 1,
    "nama": "Administrator",
    "username": "admin",
    "id_user_role": 1
  }
}
```

---

### Tambah User
```
POST /api/user
```

**Request Body:**
```json
{
  "nama": "Budi Santoso",
  "username": "budi",
  "password": "rahasia123",
  "id_user_role": 2
}
```

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama` | string | Ya | Nama lengkap |
| `username` | string | Ya | Harus unik |
| `password` | string | Ya | Minimal 6 karakter |
| `id_user_role` | integer | Ya | ID role yang ada di tabel `user_role` |

**Response 200:**
```json
{
  "status": true,
  "message": "User berhasil disimpan",
  "data": {
    "id": 3,
    "nama": "Budi Santoso",
    "username": "budi",
    "id_user_role": 2
  }
}
```

---

### Update User
```
PUT /api/user/{id}
```

**Request Body:** sama dengan Tambah, semua field opsional (`sometimes`).

---

### Hapus User
```
DELETE /api/user/{id}
```

**Response 200:**
```json
{
  "status": true,
  "message": "User berhasil dihapus"
}
```

---

### Reset Password User (oleh admin)
```
POST /api/user/{id}/password
```

**Request Body:**
```json
{
  "password": "passwordbaru",
  "password_confirmation": "passwordbaru"
}
```

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `password` | string | Ya | Minimal 6 karakter |
| `password_confirmation` | string | Ya | Harus sama dengan `password` |

---

### Ganti Password Sendiri
```
POST /api/user/change-password
```

**Request Body:**
```json
{
  "password_lama": "rahasia123",
  "password_baru": "passwordbaru",
  "password_baru_confirmation": "passwordbaru"
}
```

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `password_lama` | string | Ya | Password yang sedang aktif |
| `password_baru` | string | Ya | Minimal 6 karakter, tidak boleh sama dengan lama |
| `password_baru_confirmation` | string | Ya | Harus sama dengan `password_baru` |

---

## KATEGORI

### Daftar Kategori
```
GET /api/kategori
```
> Publik.

**Query:** `search`, `nama`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "slug": "dekorasi-pernikahan",
      "nama": "Dekorasi Pernikahan",
      "gambar": "kategori-pernikahan.jpg",
      "url_gambar": "http://localhost:8000/storage/kategori/gambar/kategori-pernikahan.jpg",
      "jumlah_produk": 12
    }
  ]
}
```

---

### Detail Kategori
```
GET /api/kategori/{id}
GET /api/kategori/by-slug/{slug}
```
> Publik.

**Response 200:**
```json
{
  "status": true,
  "message": "Kategori berhasil diambil",
  "data": {
    "id": 1,
    "slug": "dekorasi-pernikahan",
    "nama": "Dekorasi Pernikahan",
    "gambar": "kategori-pernikahan.jpg",
    "url_gambar": "http://localhost:8000/storage/kategori/gambar/kategori-pernikahan.jpg",
    "jumlah_produk": 12
  }
}
```

---

### Tambah Kategori
```
POST /api/kategori
```
> Auth. `Content-Type: multipart/form-data`

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama` | string | Ya | Maks 255 karakter |
| `gambar` | file | Ya | jpeg/png/jpg, maks 2MB |

---

### Update Kategori
```
PUT /api/kategori/{id}
```
> Auth. `Content-Type: multipart/form-data`

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama` | string | Tidak | |
| `gambar` | file | Tidak | jpeg/png/jpg, maks 2MB |

---

### Hapus Kategori
```
DELETE /api/kategori/{id}
```
> Auth.

---

## PRODUK

### Daftar Produk
```
GET /api/produk
```
> Publik.

**Query:** `search`, `id_kategori`, `slug`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "id_kategori": 1,
      "slug": "dekorasi-akad-minimalis",
      "nama": "Dekorasi Akad Minimalis",
      "deskripsi": "Paket dekorasi akad dengan konsep minimalis modern.",
      "harga": 2500000,
      "gambar": "produk-1.jpg",
      "url_gambar": "http://localhost:8000/storage/produk/gambar/produk-1.jpg",
      "nama_kategori": "Dekorasi Pernikahan",
      "jumlah_lihat": 142,
      "jumlah_suka": 30,
      "jumlah_share": 8,
      "jumlah_komentar": 5,
      "link_hubungi_wa": "https://wa.me/628123456789?text=..."
    }
  ]
}
```

---

### Detail Produk
```
GET /api/produk/{id}
GET /api/produk/by-slug/{slug}
```
> Publik. Response sama dengan item di daftar.

---

### Tambah Produk
```
POST /api/produk
```
> Auth. `Content-Type: multipart/form-data`

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `id_kategori` | integer | Ya | ID kategori yang ada |
| `nama` | string | Ya | Maks 255 karakter |
| `deskripsi` | string | Ya | |
| `harga` | numeric | Ya | |
| `gambar` | file | Ya | jpeg/png/jpg, maks 2MB |

---

### Update Produk
```
PUT /api/produk/{id}
```
> Auth. `Content-Type: multipart/form-data`. Semua field opsional.

---

### Hapus Produk
```
DELETE /api/produk/{id}
```
> Auth.

---

### Increment Engagement
```
POST /api/produk/{id}/lihat
POST /api/produk/{id}/suka
POST /api/produk/{id}/share
```
> Publik. Menambah counter 1.

**Response 200:**
```json
{
  "status": true,
  "message": "Jumlah lihat berhasil diperbaharui"
}
```

---

### Pasang Tag ke Produk
```
POST /api/produk/{id}/tag/{tag_id}
```
> Auth.

**Response 200:**
```json
{
  "status": true,
  "message": "Tag berhasil ditambahkan ke produk"
}
```

---

### Lepas Tag dari Produk
```
DELETE /api/produk/{id}/tag/{tag_id}
```
> Auth.

**Response 200:**
```json
{
  "status": true,
  "message": "Tag berhasil dihapus dari produk"
}
```

---

## GALERI

### Daftar Galeri
```
GET /api/galeri
```
> Publik.

**Query:** `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "gambar": "foto-1.jpg",
      "url_gambar": "http://localhost:8000/storage/galeri/gambar/foto-1.jpg"
    }
  ]
}
```

---

### Tambah Foto Galeri
```
POST /api/galeri
```
> Auth. `Content-Type: multipart/form-data`

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `gambar` | file | Ya | jpeg/png/jpg, maks 2MB |

---

### Update Foto Galeri
```
PUT /api/galeri/{id}
```
> Auth.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `gambar` | file | Tidak | jpeg/png/jpg, maks 2MB |

---

### Hapus Foto Galeri
```
DELETE /api/galeri/{id}
```
> Auth.

---

## KOMENTAR

### Daftar Komentar
```
GET /api/komentar
```
> Publik.

**Query:** `id_produk`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "ip_address": "127.0.0.1",
      "id_user": null,
      "id_produk": 1,
      "rating": 5,
      "nama": "Siti Rahayu",
      "uraian": "Dekorasinya bagus sekali, sesuai ekspektasi!",
      "nama_user": null,
      "nama_produk": "Dekorasi Akad Minimalis"
    }
  ]
}
```

---

### Tambah Komentar
```
POST /api/komentar
```
> Auth.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `id_produk` | integer | Ya | ID produk yang ada |
| `rating` | numeric | Ya | Angka 1–5 |
| `nama` | string | Ya | Nama komentator, maks 255 |
| `uraian` | string | Ya | Isi komentar |

---

### Update & Hapus Komentar
```
PUT /api/komentar/{id}
DELETE /api/komentar/{id}
```
> Auth.

---

## PENGATURAN

### Ambil Semua Pengaturan
```
GET /api/pengaturan
```
> Auth.

**Response 200:**
```json
{
  "status": true,
  "data": [
    { "nama": "no_whatsapp", "value": "628123456789" },
    { "nama": "nama_toko", "value": "FazDecore" }
  ]
}
```

---

### Update Pengaturan (massal)
```
PUT /api/pengaturan
```
> Auth.

**Request Body:**
```json
{
  "no_whatsapp": "628123456789",
  "nama_toko": "FazDecore Studio"
}
```

---

## PELANGGAN

> Semua endpoint pelanggan membutuhkan auth.

### Daftar Pelanggan
```
GET /api/pelanggan
```

**Query:** `search`, `nama`, `email`, `telepon`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "nama": "Rina Kartika",
      "email": "rina@email.com",
      "telepon": "08123456789",
      "alamat_text": "Jl. Mawar No. 5, Surabaya",
      "catatan": "Klien reguler"
    }
  ]
}
```

---

### Tambah Pelanggan
```
POST /api/pelanggan
```

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama` | string | Ya | Maks 255 karakter |
| `email` | string | Tidak | Format email valid |
| `telepon` | string | Tidak | Maks 50 karakter |
| `alamat_text` | string | Tidak | Alamat lengkap |
| `catatan` | string | Tidak | Catatan internal |

---

### Detail, Update, Hapus Pelanggan
```
GET    /api/pelanggan/{id}
PUT    /api/pelanggan/{id}
DELETE /api/pelanggan/{id}
```

---

## PAKET DEKORASI

Paket layanan bundel yang ditampilkan di katalog (contoh: Paket Basic, Silver, Premium).

### Daftar Paket
```
GET /api/paket
```
> Publik.

**Query:** `is_active`, `is_featured`, `search`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "slug": "paket-basic",
      "nama": "Paket Basic",
      "deskripsi": "Paket dekorasi sederhana untuk acara kecil.",
      "harga_min": 1500000,
      "harga_max": 2500000,
      "gambar": "paket-basic.jpg",
      "url_gambar": "http://localhost:8000/storage/paket/gambar/paket-basic.jpg",
      "is_featured": false,
      "is_active": true,
      "urutan": 1,
      "items": []
    }
  ]
}
```

---

### Detail Paket (dengan items)
```
GET /api/paket/{id}
GET /api/paket/by-slug/{slug}
```
> Publik. Detail otomatis menyertakan `items`.

**Response 200:**
```json
{
  "status": true,
  "message": "Paket berhasil diambil",
  "data": {
    "id": 1,
    "slug": "paket-silver",
    "nama": "Paket Silver",
    "deskripsi": "Paket dekorasi lengkap dengan backdrop premium.",
    "harga_min": 3000000,
    "harga_max": 5000000,
    "gambar": "paket-silver.jpg",
    "url_gambar": "http://localhost:8000/storage/paket/gambar/paket-silver.jpg",
    "is_featured": true,
    "is_active": true,
    "urutan": 2,
    "items": [
      { "id": 1, "id_paket": 1, "nama": "Backdrop 3x4 meter", "urutan": 1 },
      { "id": 2, "id_paket": 1, "nama": "Meja dan kursi hias", "urutan": 2 },
      { "id": 3, "id_paket": 1, "nama": "Free konsultasi desain", "urutan": 3 }
    ]
  }
}
```

---

### Urutan Terakhir Paket
```
GET /api/paket/last-urutan
```
> Publik. Mengembalikan nilai `urutan` tertinggi yang sudah ada, berguna untuk menentukan urutan paket baru.

**Response 200:**
```json
{
  "status": true,
  "message": "Urutan terakhir paket berhasil diambil",
  "data": {
    "urutan": 5
  }
}
```

> Jika belum ada paket, `urutan` bernilai `0`.

---

### Tambah Paket
```
POST /api/paket
```
> Auth. `Content-Type: multipart/form-data`

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama` | string | Ya | Maks 150 karakter |
| `slug` | string | Tidak | Auto-generate dari nama jika kosong |
| `deskripsi` | string | Tidak | |
| `harga_min` | integer | Tidak | Harga minimum |
| `harga_max` | integer | Tidak | Harga maksimum |
| `gambar` | file | Tidak | jpeg/png/jpg, maks 2MB |
| `is_featured` | boolean | Tidak | Default false |
| `is_active` | boolean | Tidak | Default true |
| `urutan` | integer | Tidak | Urutan tampil, default 0 |
| `items` | array | Tidak | Daftar item paket yang akan dibuat sekaligus |
| `items[].nama` | string | Ya* | Maks 255 karakter. *Wajib jika `items` diisi |
| `items[].urutan` | integer | Tidak | Default 0 |

**Contoh request dengan items:**
```json
{
  "nama": "Paket Silver",
  "harga_min": 3000000,
  "harga_max": 5000000,
  "urutan": 2,
  "items": [
    { "nama": "Backdrop 3x4 meter", "urutan": 1 },
    { "nama": "Meja dan kursi hias", "urutan": 2 },
    { "nama": "Free konsultasi desain", "urutan": 3 }
  ]
}
```

**Response 200:**
```json
{
  "status": true,
  "message": "Paket berhasil disimpan",
  "data": {
    "id": 1,
    "slug": "paket-silver",
    "nama": "Paket Silver",
    "harga_min": 3000000,
    "harga_max": 5000000,
    "urutan": 2,
    "items": [
      { "id": 1, "id_paket": 1, "nama": "Backdrop 3x4 meter", "urutan": 1 },
      { "id": 2, "id_paket": 1, "nama": "Meja dan kursi hias", "urutan": 2 },
      { "id": 3, "id_paket": 1, "nama": "Free konsultasi desain", "urutan": 3 }
    ]
  }
}
```

---

### Update Paket
```
PUT /api/paket/{id}
```
> Auth. `Content-Type: multipart/form-data`. Semua field opsional.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama` | string | Tidak | Maks 150 karakter |
| `slug` | string | Tidak | |
| `deskripsi` | string | Tidak | |
| `harga_min` | integer | Tidak | |
| `harga_max` | integer | Tidak | |
| `gambar` | file | Tidak | jpeg/png/jpg, maks 2MB |
| `is_featured` | boolean | Tidak | |
| `is_active` | boolean | Tidak | |
| `urutan` | integer | Tidak | |
| `items` | array | Tidak | Sync penuh daftar item paket (lihat keterangan di bawah) |
| `items[].id` | integer | Tidak | ID item yang sudah ada untuk diupdate. Kosongkan untuk item baru |
| `items[].nama` | string | Ya* | *Wajib jika `items` diisi |
| `items[].urutan` | integer | Tidak | Default 0 |

**Perilaku field `items` saat update:**
- Jika `items` **dikirim** → sync penuh: item dengan `id` diupdate, item tanpa `id` dibuat baru, item di DB yang tidak ada dalam payload dihapus.
- Jika `items` **tidak dikirim** → items tidak disentuh.

**Contoh request sync items:**
```json
{
  "items": [
    { "id": 1, "nama": "Backdrop 3x4 meter (update)", "urutan": 1 },
    { "nama": "Item baru tambahan", "urutan": 4 }
  ]
}
```

> Item dengan `id: 2` dan `id: 3` yang sebelumnya ada akan dihapus karena tidak disertakan.

---

### Hapus Paket
```
DELETE /api/paket/{id}
```
> Auth. Menghapus paket beserta seluruh items-nya sekaligus.

**Response 200:**
```json
{
  "status": true,
  "message": "Paket berhasil dihapus"
}
```

---

## PAKET ITEM

Daftar isi/keuntungan dalam setiap paket. Untuk tambah/update/hapus item secara massal, gunakan field `items` pada endpoint Tambah/Update Paket. Endpoint di bawah digunakan untuk operasi per-item secara individual.

### Daftar Item Milik Paket
```
GET /api/paket/{id}/items
```
> Publik.

**Response 200:**
```json
{
  "data": [
    { "id": 1, "id_paket": 1, "nama": "Backdrop 3x4 meter", "urutan": 1 },
    { "id": 2, "id_paket": 1, "nama": "Setup & bongkar termasuk", "urutan": 2 }
  ]
}
```

---

### Urutan Terakhir Item dalam Paket
```
GET /api/paket/{id}/items/last-urutan
```
> Publik. Mengembalikan nilai `urutan` tertinggi dari items milik paket tertentu, berguna untuk menentukan urutan item baru.

**Response 200:**
```json
{
  "status": true,
  "message": "Urutan terakhir paket item berhasil diambil",
  "data": {
    "urutan": 3
  }
}
```

> Jika paket belum memiliki item, `urutan` bernilai `0`.

---

### Tambah Item Paket (individual)
```
POST /api/paket-item
```
> Auth.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `id_paket` | integer | Ya | ID paket yang ada |
| `nama` | string | Ya | Maks 255 karakter |
| `urutan` | integer | Tidak | Default 0 |

---

### Detail, Update, Hapus Item (individual)
```
GET    /api/paket-item/{id}
PUT    /api/paket-item/{id}
DELETE /api/paket-item/{id}
```
> GET publik. PUT & DELETE auth. Update: semua field opsional.

**Query GET daftar:** `id_paket`, `sort`, `perPage`, `all`

---

## TESTIMONI

Ulasan klien yang dikurasi admin untuk ditampilkan di katalog.

### Daftar Testimoni
```
GET /api/testimoni
```
> Publik.

**Query:** `is_published`, `is_featured`, `rating`, `search`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "nama_klien": "Dewi Lestari",
      "foto_klien": "foto-dewi.jpg",
      "url_foto_klien": "http://localhost:8000/storage/testimoni/foto/foto-dewi.jpg",
      "rating": 5,
      "pesan": "Dekorasinya sangat cantik dan sesuai dengan tema yang kami inginkan!",
      "acara": "Pernikahan",
      "tanggal_acara": "2025-03-15",
      "is_featured": true,
      "is_published": true,
      "created_at": "2025-03-20T10:00:00.000000Z"
    }
  ]
}
```

---

### Tambah Testimoni
```
POST /api/testimoni
```
> Auth. `Content-Type: multipart/form-data`

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama_klien` | string | Ya | Maks 150 karakter |
| `foto_klien` | file | Tidak | jpeg/png/jpg, maks 2MB |
| `rating` | integer | Ya | Angka 1–5 |
| `pesan` | string | Ya | Isi testimoni |
| `acara` | string | Tidak | Jenis acara, contoh: Pernikahan, Ulang Tahun |
| `tanggal_acara` | date | Tidak | Format: `Y-m-d` |
| `is_featured` | boolean | Tidak | Tampilkan sebagai highlight |
| `is_published` | boolean | Tidak | Publikasikan ke katalog |

---

### Detail, Update, Hapus Testimoni
```
GET    /api/testimoni/{id}
PUT    /api/testimoni/{id}
DELETE /api/testimoni/{id}
```
> GET publik. PUT & DELETE auth. Update: semua field opsional.

---

## JADWAL KETERSEDIAAN

Kalender sederhana untuk mengelola ketersediaan tanggal layanan.

### Daftar Jadwal
```
GET /api/jadwal
```
> Publik.

**Query:** `status`, `dari`, `sampai`, `bulan`, `tahun`, `sort`, `perPage`, `all`

| Parameter | Contoh | Keterangan |
|-----------|--------|------------|
| `status` | `tersedia` | Filter: `tersedia`, `terpesan`, `blokir` |
| `dari` | `2025-12-01` | Tanggal mulai (format Y-m-d) |
| `sampai` | `2025-12-31` | Tanggal akhir (format Y-m-d) |
| `bulan` | `12` | Filter bulan (1–12), gunakan bersama `tahun` |
| `tahun` | `2025` | Filter tahun |

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "tanggal": "2025-12-20",
      "status": "terpesan",
      "catatan": "Wedding Rina & Budi"
    },
    {
      "id": 2,
      "tanggal": "2025-12-25",
      "status": "blokir",
      "catatan": "Libur Natal"
    }
  ]
}
```

---

### Cek Ketersediaan Tanggal
```
GET /api/jadwal/cek-tanggal/{tanggal}
```
> Publik. Format tanggal: `Y-m-d`.

**Contoh:** `GET /api/jadwal/cek-tanggal/2025-12-25`

**Response 200 — tanggal tidak terdaftar (tersedia):**
```json
{
  "status": true,
  "message": "Cek tanggal berhasil",
  "data": null,
  "tersedia": true
}
```

**Response 200 — tanggal terdaftar:**
```json
{
  "status": true,
  "message": "Cek tanggal berhasil",
  "data": {
    "id": 2,
    "tanggal": "2025-12-25",
    "status": "terpesan",
    "catatan": "Wedding Rina & Budi"
  },
  "tersedia": false
}
```

---

### Tambah Jadwal
```
POST /api/jadwal
```
> Auth.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `tanggal` | date | Ya | Format `Y-m-d`. Harus unik (satu tanggal satu record) |
| `status` | string | Ya | `tersedia`, `terpesan`, atau `blokir` |
| `catatan` | string | Tidak | Maks 255 karakter |

---

### Update Jadwal
```
PUT /api/jadwal/{id}
```
> Auth. Semua field opsional.

**Contoh — tandai terpesan:**
```json
{
  "status": "terpesan",
  "catatan": "Wedding Andi & Sari"
}
```

---

### Hapus Jadwal
```
DELETE /api/jadwal/{id}
```
> Auth.

---

## FAQ

Pertanyaan yang sering diajukan, ditampilkan di halaman publik.

### Daftar FAQ
```
GET /api/faq
```
> Publik.

**Query:** `search`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    {
      "id": 1,
      "pertanyaan": "Apakah tersedia untuk acara di luar kota?",
      "jawaban": "Ya, kami melayani dekorasi di luar kota dengan biaya tambahan transportasi.",
      "urutan": 1
    }
  ]
}
```

---

### Detail FAQ
```
GET /api/faq/{id}
```
> Publik.

**Response 200:**
```json
{
  "status": true,
  "message": "FAQ berhasil diambil",
  "data": {
    "id": 1,
    "pertanyaan": "Apakah tersedia untuk acara di luar kota?",
    "jawaban": "Ya, kami melayani dekorasi di luar kota dengan biaya tambahan transportasi.",
    "urutan": 1
  }
}
```

---

### Urutan Terakhir FAQ
```
GET /api/faq/last-urutan
```
> Publik. Mengembalikan nilai `urutan` tertinggi yang sudah ada, berguna untuk menentukan urutan FAQ baru.

**Response 200:**
```json
{
  "status": true,
  "message": "Urutan terakhir FAQ berhasil diambil",
  "data": {
    "urutan": 5
  }
}
```

> Jika belum ada FAQ, `urutan` bernilai `0`.

---

### Tambah FAQ
```
POST /api/faq
```
> Auth.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `pertanyaan` | string | Ya | Teks pertanyaan |
| `jawaban` | string | Ya | Teks jawaban |
| `urutan` | integer | Tidak | Urutan tampil, default 0 |

**Response 200:**
```json
{
  "status": true,
  "message": "FAQ berhasil disimpan",
  "data": {
    "id": 1,
    "pertanyaan": "Apakah tersedia untuk acara di luar kota?",
    "jawaban": "Ya, kami melayani dekorasi di luar kota dengan biaya tambahan transportasi.",
    "urutan": 1
  }
}
```

---

### Update FAQ
```
PUT /api/faq/{id}
```
> Auth. Semua field opsional.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `pertanyaan` | string | Tidak | |
| `jawaban` | string | Tidak | |
| `urutan` | integer | Tidak | |

---

### Hapus FAQ
```
DELETE /api/faq/{id}
```
> Auth.

**Response 200:**
```json
{
  "status": true,
  "message": "FAQ berhasil dihapus"
}
```

---

## TAG

Label/kata kunci untuk memudahkan filter produk di katalog.

### Daftar Tag
```
GET /api/tag
```
> Publik.

**Query:** `search`, `slug`, `sort`, `perPage`, `all`

**Response 200:**
```json
{
  "data": [
    { "id": 1, "slug": "minimalis", "nama": "Minimalis" },
    { "id": 2, "slug": "outdoor", "nama": "Outdoor" },
    { "id": 3, "slug": "pernikahan", "nama": "Pernikahan" }
  ]
}
```

---

### Tambah Tag
```
POST /api/tag
```
> Auth.

| Field | Tipe | Wajib | Keterangan |
|-------|------|-------|------------|
| `nama` | string | Ya | Maks 100 karakter |
| `slug` | string | Tidak | Maks 110 karakter, unik. Auto-generate dari nama jika kosong |

---

### Detail, Update, Hapus Tag
```
GET    /api/tag/{id}
PUT    /api/tag/{id}
DELETE /api/tag/{id}
```
> GET publik. PUT & DELETE auth. Update: semua field opsional.

---

## Kode Status HTTP

| Kode | Keterangan |
|------|------------|
| `200` | Sukses |
| `401` | Tidak terautentikasi (token tidak ada / expired) |
| `403` | Tidak punya izin |
| `404` | Data tidak ditemukan |
| `422` | Validasi gagal |
| `429` | Terlalu banyak request (rate limit) |
| `500` | Error server internal |
