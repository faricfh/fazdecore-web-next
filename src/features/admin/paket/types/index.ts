export interface PaketItem {
  id?: number | null;
  id_paket?: number | null;
  nama?: string | null;
  urutan?: number | null;
}

export interface Paket {
  id?: number | null;
  slug?: string | null;
  nama?: string | null;
  deskripsi?: string | null;
  harga_min?: number | null;
  harga_max?: number | null;
  gambar?: string | null;
  url_gambar?: string | null;
  is_featured?: boolean | null;
  is_active?: boolean | null;
  urutan?: number | null;
  jumlah_item?: number | null;
  items?: PaketItem[];
}

export interface PaketFilter {
  page?: number | null;
  perPage?: number | null;
  is_active?: boolean | number | null;
  is_featured?: boolean | number | null;
  search?: string | null;
  sort?: string | null;
}

export interface PaketError {
  message?: string | null;
  errors?: {
    nama?: string[] | null;
    slug?: string[] | null;
    deskripsi?: string[] | null;
    harga_min?: string[] | null;
    harga_max?: string[] | null;
    gambar?: string[] | null;
    is_featured?: string[] | null;
    is_active?: string[] | null;
    urutan?: string[] | null;
  };
}

export interface PaketItemError {
  message?: string | null;
  errors?: {
    id_paket?: string[] | null;
    nama?: string[] | null;
    urutan?: string[] | null;
  };
}
