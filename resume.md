#codebase
Lanjutkan refactor yang kemarin terhenti sesuai "Refactor Plan — Feature-Based Clean Architecture".
Mulai dari checklist Tahap 1 pada langkah terakhir yang belum selesai. 
Prioritas:
1) Tambah/cek alias path TypeScript: @features/* dan @shared/* (tsconfig & next config).
2) Pindahkan TokenService ke src/shared/auth/token.service.ts + buat re-export kompatibel di src/services/TokenService.ts.
3) Pindahkan service per fitur ke src/features/**/api/* (Auth, Produk, Kategori, Galeri, Pengaturan, User) + re-export kompatibel di src/services/*.
4) Update semua impor yang masih mengarah ke src/services/* agar pakai @features/* atau @shared/*.
5) Jalankan pengecekan build singkat, dan tampilkan daftar file yang diubah.

Jika perlu menjalankan script/command, tampilkan dulu rencana perintahnya sebelum eksekusi.
