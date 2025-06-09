export interface Galeri {
  id?: number | null;
  gambar?: string | null;
  url_gambar?: string | null;
}

export interface GaleriFilter {
  page?: number | null;
  perPage?: number | null;
  nama?: string | null;
}