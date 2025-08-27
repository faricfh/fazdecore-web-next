# Refactor Plan — Feature-Based Clean Architecture

Tujuan refactor ini adalah merapikan struktur kode menjadi berbasis fitur (feature-based),
serta memisahkan concern per lapisan (domain, application, infrastructure, UI) tanpa
memecah routing Next.js (App Router tetap di `src/app`).

## Prinsip

- Feature-first: setiap fitur memiliki folder sendiri (komponen, hooks, api, tipe/validasi).
- Layering ringan: domain/types, application/hooks/use-cases, infrastructure/api/client, UI/components.
- Shared infra terpusat: utilitas global seperti axios client, token service, dsb.
- Incremental & backwards-compatible: gunakan file kompatibilitas (re-export) agar impor lama tetap jalan.

## Struktur Target (ringkas)

```
src/
  app/                        # Next.js App Router (tetap)
  features/
    auth/
      api/
        auth.service.ts
      login/ ...
      logout/ ...
    admin/
      produk/
        api/produk.service.ts
        components/...
        hooks/...
        types/...
      kategori/
        api/kategori.service.ts
      galeri/
        api/galeri.service.ts
      pengaturan/
        api/pengaturan.service.ts
      user/
        api/user.service.ts
  shared/
    auth/
      token.service.ts
    (opsional) api/, utils/, ui/...
  lib/                        # axios/apiClient tetap di sini untuk tahap 1
  services/                   # sementara: berisi re-export ke lokasi baru
```

Catatan: Folder `src/app` tetap untuk entry routes/layouts. File halaman akan
mengimpor logic dari `src/features/**`.

## Tahap Refactor (Iteratif)

1) Tambah alias path TypeScript: `@features/*` dan `@shared/*`.
2) Pindahkan `TokenService` ke `src/shared/auth/token.service.ts`.
3) Pindahkan service per fitur ke `src/features/.../api/*`:
   - AuthService → `features/auth/api/auth.service.ts`
   - ProdukService → `features/admin/produk/api/produk.service.ts`
   - KategoriService → `features/admin/kategori/api/kategori.service.ts`
   - GaleriService → `features/admin/galeri/api/galeri.service.ts`
   - PengaturanService → `features/admin/pengaturan/api/pengaturan.service.ts`
   - UserService → `features/admin/user/api/user.service.ts`
4) Tambah file kompatibilitas di `src/services/*` yang re-export dari lokasi baru
   (agar impor lama tidak putus). Hapus folder `src/services` setelah migrasi impor selesai.
5) Secara bertahap pindahkan tipe/validasi spesifik fitur ke dalam folder `types/` di fitur terkait
   (bila belum ada), dan sesuaikan impor.
6) Setelah semua impor lama diganti ke `@features/*`/`@shared/*`, hapus re-export kompatibilitas.

## Catatan Implementasi

- Tidak mengubah `src/lib/axios.ts` dan `src/lib/apiClient.ts` pada tahap awal untuk meminimalkan dampak.
- Middleware, layouts, dan komponen generik tetap di tempatnya; fitur menggunakan service/hook dari folder feature.
- Pastikan `.env.local` mendefinisikan `BASE_URL` karena `next.config.ts` mengekspos `env.baseUrl`.

## Checklist Tahap 1 (saat ini)

- [x] Tambah dokumen rencana ini.
- [ ] Tambah alias path TypeScript.
- [ ] Pindahkan TokenService → shared (dengan re-export kompatibel).
- [ ] Pindahkan service per fitur → features/*/api (dengan re-export kompatibel).
- [ ] Cek kompilasi/impornya secara bertahap.

