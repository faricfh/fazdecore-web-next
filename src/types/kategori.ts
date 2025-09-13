export interface Kategori {
  id?: number | null;
  slug?: string | null;
  nama?: string | null;
  deskripsi?: string | null;
  gambar?: string | null;
  url_gambar?: string | null;
  jumlah_produk?: number | null;
  gambarSource?: File | null;
}

export interface KategoriFilter {
  page?: number | null;
  perPage?: number | null;
  nama?: string | null;
  sort?: string | null;
}
