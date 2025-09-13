#codebase
Tolong refactor project ini supaya mengikuti arsitektur feature-based (clean architecture). 
Fokus dulu ke area publik (bukan admin). 
Susun ulang folder menjadi per-feature, misalnya: 
- features/home (Hero, Section, dsb)
- features/auth (Login, Register)
- features/produk (ProductList, ProductCard)
- features/shared (Header, Footer, Button, Layout, utils)

Selain itu, sesuaikan semua tampilan publik agar konsisten dengan tema warna yang sudah didefinisikan di globals.css:

@theme {
  --color-dark-gray: #232323;
  --color-dark-gray-200: #2e2e2e;
  --color-dark-gray-300: #404040;
  --color-dark-gray-400: #4d4d4d;
  --color-light-gray: #b0b0b0;
  --color-gold: #ceac6e;
}

Gunakan gold sebagai warna aksen, dark-gray sebagai background utama, light-gray untuk teks, dan variasi dark-gray untuk card/section. 
Pastikan style mengalir rapi, elegan, dan menyatu.