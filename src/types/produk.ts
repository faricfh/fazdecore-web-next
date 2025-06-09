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
  page?: number;
  perPage?: number;
  id_kategori?: number;
  nama?: string;
  harga_min?: number;
  harga_max?: number;
  id_not_in?: number;
  sort?: string;
}