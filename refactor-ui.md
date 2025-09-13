#codebase
Refactor total UI/UX untuk area publik di `src/app/(main)` dengan prinsip clean & konsisten tema berikut:

@theme {
  --color-dark-gray: #232323;
  --color-dark-gray-200: #2e2e2e;
  --color-dark-gray-300: #404040;
  --color-dark-gray-400: #4d4d4d;
  --color-light-gray: #b0b0b0;
  --color-gold: #ceac6e;
}

untuk `dark-gray-200`, `dark-gray-300`, `dark-gray-400` Sesuaikan lagi saja jika dibutuhkan agar kontras terasa nyaman dan menyatu dengan base.

## Tujuan
- Membombardir (revamp total) tampilan di `src/app/(main)` agar lebih modern, rapi, nyaman dibaca, dan selaras tema.
- Menggunakan komponen UI reusable, konsisten spacing/typography/kontras, aksesibel, dan responsif.
- Tanpa mengubah logika bisnis/data fetching yang sudah ada.

## Pedoman Desain (wajib)
- Background utama: `bg-dark-gray`, teks body: `text-light-gray`, heading/aksen: `text-gold`.
- Card/section: `bg-dark-gray-200` / `bg-dark-gray-300`, gunakan rounding besar + shadow halus.
- Hover/focus: transisi halus menuju `dark-gray-400` atau aksen `gold`; fokus ring jelas (aksesibel).
- Tidak ada hardcode hex; gunakan utility Tailwind yang memetakan ke token `@theme`.
- Typography hierarki:
  - H1: `text-4xl md:text-5xl font-extrabold text-gold`
  - H2: `text-2xl md:text-3xl font-bold text-light-gray`
  - Body: `text-base md:text-lg text-light-gray/90 leading-relaxed`
  - Caption/small: `text-sm text-light-gray/70`
- Spacing:
  - Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
  - Section: `py-12 md:py-16`
  - Grid: `gap-6 md:gap-8`
- Motion (ringan, non-intrusif): `transition-all duration-300`, animasi masuk `opacity/translate` kecil.
- Aksesibilitas: kontras minimal AA, `aria-label` pada nav/CTA, fokus ring terlihat.

## Perubahan Terarah (prioritas)
1) **Layout Publik**
   - Buat atau gunakan `PublicLayout` untuk `(main)`:
     - Wrapper: `min-h-screen bg-dark-gray text-light-gray flex flex-col`
     - Container utama: `flex-1`
   - Header:
     - Navbar sticky, `bg-dark-gray/80` + backdrop blur, link hover `text-gold`
   - Footer:
     - `bg-dark-gray-300` dengan teks `text-light-gray/80`, link hover `text-gold`

2) **Komponen dasar (reusable)**
   Buat/rapikan di `src/features/shared/components/ui`:
   - `Button.tsx`: 
     - `primary`: `bg-gold text-dark-gray hover:bg-dark-gray-300 hover:text-gold`
     - `secondary`: `bg-dark-gray-300 text-light-gray hover:bg-dark-gray-400`
     - Tambah prop `size` (`sm`, `md`, `lg`) dan `fullWidth`.
   - `Card.tsx`: 
     - `bg-dark-gray-200 rounded-2xl p-6 md:p-8 shadow`
     - Variasi `interactive` (tambah hover elevasi + border `border-gold/30`).
   - `Section.tsx`:
     - Wrapper section dengan container + `py-12 md:py-16`
     - Opsional `title`, `subtitle` (pakai tipografi di atas).
   - `Chip/Badge.tsx` sederhana: `bg-dark-gray-300 text-light-gray px-3 py-1 rounded-full`

3) **Halaman Home**
   - `HeroSection.tsx`:
     - Latar gradien lembut `from-dark-gray to-dark-gray-300`
     - H1 emas besar, subheading light gray, dua tombol CTA (primary/secondary)
     - Ilustrasi/placeholder optional dengan `Card interactive`
   - `FeatureSection.tsx`:
     - Grid 3–6 item: ikon kecil (SVG), judul `text-light-gray`, deskripsi `text-light-gray/80`
     - Card interactive, border tipis `border-dark-gray-400/40`
   - `TestimonialSection.tsx` (jika ada):
     - Carousel ringan / grid 2 kolom, card testimoni
   - `CTASection.tsx`:
     - Band CTA sederhana, heading `text-gold`, tombol `primary`
   - Integrasikan semua ke `src/app/(main)/page.tsx` melalui `PublicLayout`.

4) **Halaman lain dalam `(main)`**
   - Terapkan pola Section + Card + Button yang sama untuk halaman info/konten lainnya.
   - Pastikan semua link/cta konsisten hover/focus + warna.

5) **Aksesibilitas & QA**
   - Tambahkan `aria-label` pada nav, alt pada img, role yang sesuai.
   - Cek kontras (gold vs dark-gray = aman, light-gray teks terhadap dark-gray).
   - Pastikan semua tombol bisa di-tab, fokus ring terlihat.

## Ketentuan Teknis
- Jangan gunakan style inline; gunakan kelas Tailwind yang sesuai token tema.
- Hindari library CSS tambahan; cukup Tailwind + komponen React.
- Jangan ganti struktur data atau endpoint; UI-only refactor.
- Tampilkan **Rencana Perubahan** (list file yang akan diubah/ditambah) SEBELUM mengedit.
- Setelah persetujuan/lanjut, tampilkan **diff** semua file yang diubah.

## Output yang Diharapkan
- File baru/diubah untuk `PublicLayout`, Header, Footer.
- Komponen UI (`Button`, `Card`, `Section`, `Badge`).
- Section halaman Home (`HeroSection`, `FeatureSection`, `TestimonialSection` opsional, `CTASection`).
- Integrasi ke `src/app/(main)/page.tsx`.
- Ringkasan final: daftar file diubah, komponen baru, dan saran perbaikan lanjutan (jika ada).
