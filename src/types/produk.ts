export interface Produk {
  id?: number | null;
  id_kategori?: number | null;
  slug?: string | null;
  nama?: string | null;
  deskripsi?: string | null;
  harga?: number | null;
  gambar?: string | null;
  jumlah_lihat?: number | null;
  nama_kategori?: string | null;
  url_gambar?: string | null;
  link_hubungi_wa?: string | null;
  gambarSource?: File | null;
}

export interface ProdukFilter {
  page?: number | null;
  perPage?: number | null;
  id_kategori?: number | null;
  nama?: string;
  kategori?: string;
  harga_min?: number | null;
  harga_max?: number | null;
  id_not_in?: number | null;
  sort?: string | null;
}