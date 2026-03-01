# README UI/UX Refactor Menyeluruh - Fazdecore

Dokumen ini menjadi acuan resmi refactor tampilan website (layout, warna, tema, posisi elemen, komponen, button, spacing, dan hierarchy).

Status saat ini: `BATCH-1 COMPLETED (Public Priority Pages)`.

## 1) Tujuan Refactor

- Mengubah tampilan website secara menyeluruh agar lebih modern, konsisten, dan jelas secara UX.
- Menjaga business logic, API flow, dan struktur data tetap aman.
- Menyiapkan design foundation yang reusable supaya maintainable untuk jangka panjang.

## 2) Scope Refactor

### In Scope
- Public website: semua halaman `src/app/(main)`.
- Shared visual style yang dipakai public:
  - `src/styles/main.css`
  - `src/layouts/main/**`
  - `src/features/main/**`
  - Komponen presentational di `src/components/ui/**` yang dipakai public.
- Konsistensi elemen UI: warna, typography, button, card, form state, section spacing, CTA.

### Out of Scope (sementara)
- Halaman auth: `src/app/(auth)`.
- Halaman admin/dashboard: `src/app/(admin)`.
- Perubahan backend/API/business rules.

## 3) Strategi Kerja (Wajib Urut)

### Phase A - Discovery & Brief Final
Output:
- Preferensi visual final dari owner.
- Prioritas halaman.
- Batasan yang tidak boleh diubah.

### Phase B - Design Foundation
Output:
- Theme tokens final: color, font scale, spacing, radius, shadow, motion.
- Variants komponen inti: button, input, card, section wrapper, badge.

### Phase C - Implementasi Bertahap
Output:
- Batch 1: Layout shell publik (header, footer, nav, global spacing).
- Batch 2: Homepage (`/`) full revamp.
- Batch 3: Kategori + Dekorasi list (`/kategori`, `/dekorasi`).
- Batch 4: Dekorasi detail (`/dekorasi/[slug]`) + polish interaksi.

### Phase D - QA & Stabilization
Output:
- Responsive check: mobile/tablet/desktop.
- Accessibility dasar: kontras, focus state, keyboard flow.
- Regression check: routing, CTA utama, form/filter.

## 4) Definition of Done

Refactor dianggap selesai jika:
1. Semua halaman public (`(main)`) konsisten dalam visual system baru.
2. Komponen inti punya style/state yang seragam (default/hover/focus/disabled).
3. UX flow utama jelas: user landing -> browse -> lihat detail -> klik CTA.
4. Lint/build aman.

## 5) Format Brief yang Harus Anda Isi

Silakan isi template berikut (copy-paste lalu jawab):

```md
## BRIEF UI/UX FINAL

1. Gaya visual utama:
   (contoh: clean minimal luxury / modern editorial / bold premium / dll)

2. Referensi website (3-5 link):
   -
   -
   -

3. Preferensi warna brand:
   - Primary:
   - Secondary:
   - Accent:
   - Background:
   - Warna yang dihindari:

4. Preferensi tipografi:
   - Kesan font: (elegan / tegas / playful / formal)
   - Contoh font favorit (jika ada):

5. Tingkat perubahan yang diinginkan:
   (soft refresh / medium revamp / major overhaul)

6. Prioritas halaman (urutkan 1-4):
   - Home
   - Kategori
   - Dekorasi list
   - Dekorasi detail

7. Komponen yang paling ingin dibenahi dulu:
   (contoh: navbar, hero, card produk, button CTA, footer, filter)

8. Batasan wajib (tidak boleh diubah):
   -

9. Target utama bisnis dari redesign:
   (contoh: lead WhatsApp, trust premium, conversion katalog)
```

## 6) Aturan Eksekusi Setelah Brief Lengkap

Setelah template brief di atas Anda isi lengkap:
1. Brief dikunci sebagai acuan eksekusi.
2. Refactor langsung dijalankan sesuai urutan prioritas di brief.
3. Setiap batch dilaporkan dengan:
   - Ringkasan perubahan.
   - Daftar file yang diubah.
   - Hasil lint/test/validasi.

## 7) Progress Log

```md
## [Tanggal] - Batch N
- Scope:
- File utama yang diubah:
- Dampak UI/UX:
- Risiko/Isu:
- Status QA:
- Next batch:
```

## [2026-03-01] - Brief Locked
- Gaya visual: Elegant Minimalist & Clean.
- Tema: Light theme (off-white/champagne) dengan aksen soft gold.
- Tipografi: Serif untuk heading, sans-serif untuk body.
- Tingkat perubahan: Major redesign.
- Prioritas: Home -> Kategori -> Dekorasi Detail.
- Komponen prioritas: Hero, Navbar, CTA.
- Batasan: Logo/brand tetap, WhatsApp selalu mudah diakses.
- Target: Branding premium + konversi WhatsApp.

## [2026-03-01] - Batch 1 (Public Priority Overhaul)
- Scope:
  - Rebuild visual foundation ke light premium.
  - Refactor shell publik (header/footer/nav + floating WhatsApp).
  - Revamp home sections, kategori, dekorasi list, dekorasi detail.
- File utama yang diubah:
  - `src/app/layout.tsx`
  - `src/app/(main)/layout.tsx`
  - `src/styles/main.css`
  - `src/layouts/main/MainLayout.tsx`
  - `src/layouts/main/components/Header.tsx`
  - `src/layouts/main/components/NavLinks.tsx`
  - `src/layouts/main/components/Footer.tsx`
  - `src/layouts/main/components/FloatingWhatsAppButton.tsx`
  - `src/features/main/home/components/*`
  - `src/app/(main)/kategori/page.tsx`
  - `src/app/(main)/dekorasi/page.tsx`
  - `src/app/(main)/dekorasi/[slug]/page.tsx`
  - `src/features/main/kategori/components/KategoriItem.tsx`
  - `src/features/main/dekorasi/components/*`
- Dampak UI/UX:
  - Layout lebih clean dengan white space luas dan fokus foto dekorasi.
  - Hero diganti menjadi banner besar berkualitas tinggi.
  - CTA lebih menonjol namun tetap elegan.
  - WhatsApp selalu terlihat lewat floating button di semua halaman publik.
- Risiko/Isu:
  - Perlu review visual real device untuk micro-spacing (terutama mobile kecil).
- Status QA:
  - `npm.cmd run lint` lolos tanpa warning/error.
- Next batch:
  - Fine-tuning hierarchy visual + polish animasi/performa gambar.

---

Catatan: Dokumen ini sengaja dibuat sebagai kontrak kerja refactor agar eksekusi konsisten dan tidak bolak-balik arah desain.
## [2026-03-01] - Batch 2 (UX Polish + Stability)
- Scope:
  - Polishing motion/reveal experience agar lebih halus di tema baru.
  - Fix stabilitas komponen slider saat ada lebih dari satu slider dalam satu halaman.
  - Konsistensi visual halaman 404 ke design system light premium.
- File utama yang diubah:
  - `src/features/main/home/widgets/SwiperProduk.tsx`
  - `src/layouts/main/components/Aos.tsx`
  - `src/app/not-found.tsx`
- Dampak UI/UX:
  - Navigasi slider tidak saling bentrok antar-section.
  - Animasi scroll lebih lembut dan cepat dibaca user.
  - Halaman not-found sekarang menyatu dengan branding baru.
- Risiko/Isu:
  - Tidak ada isu fungsional terdeteksi saat lint.
- Status QA:
  - `npm.cmd run lint` lolos tanpa warning/error.
- Next batch:
  - Final visual pass berbasis feedback Anda (spacing micro-level + penajaman copy CTA).
## [2026-03-01] - Batch 3 (Final Conversion Polish)
- Scope:
  - Polishing ritme section homepage agar lebih jelas saat scroll.
  - Penguatan CTA conversion pada halaman detail dekorasi untuk user mobile.
  - Peningkatan aksesibilitas global via focus-visible state.
- File utama yang diubah:
  - `src/app/(main)/page.tsx`
  - `src/features/main/home/components/HeroSection.tsx`
  - `src/styles/main.css`
  - `src/layouts/main/components/FloatingWhatsAppButton.tsx`
  - `src/app/(main)/dekorasi/[slug]/page.tsx`
- Dampak UI/UX:
  - Alur home lebih terstruktur dengan transisi section bertahap.
  - CTA "Hubungi Sekarang" selalu tersedia di detail produk pada mobile (sticky bar).
  - Navigasi keyboard/focus jadi lebih jelas di semua elemen interaktif.
- Risiko/Isu:
  - Perlu feedback visual terakhir untuk tuning copy/spacing mikro.
- Status QA:
  - `npm.cmd run lint` lolos tanpa warning/error.
- Next batch:
  - Final sign-off dari Anda, lalu freeze UI public untuk lanjut area auth/admin (jika diinstruksikan).
## [2026-03-01] - Public UI Freeze
- Keputusan:
  - Refactor UI/UX area public (`src/app/(main)`) dinyatakan freeze.
  - Area `auth/admin` ditunda sesuai arahan owner.
- Cakupan freeze:
  - Theme foundation, layout shell, home, kategori, dekorasi list, dekorasi detail, CTA WhatsApp.
- Catatan:
  - Perubahan berikutnya di area public hanya bugfix atau request minor eksplisit.
