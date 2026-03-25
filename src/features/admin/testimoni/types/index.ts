export interface Testimoni {
  id?: number | null;
  nama_klien?: string | null;
  foto_klien?: string | null;
  url_foto_klien?: string | null;
  rating?: number | null;
  pesan?: string | null;
  acara?: string | null;
  tanggal_acara?: string | null;
  is_featured?: boolean | null;
  is_published?: boolean | null;
  created_at?: string | null;
}

export interface TestimoniFilter {
  page?: number | null;
  perPage?: number | null;
  is_published?: boolean | number | null;
  is_featured?: boolean | number | null;
  rating?: number | null;
  search?: string | null;
  sort?: string | null;
}

export interface TestimoniError {
  message?: string | null;
  errors?: {
    nama_klien?: string[] | null;
    foto_klien?: string[] | null;
    rating?: string[] | null;
    pesan?: string[] | null;
    acara?: string[] | null;
    tanggal_acara?: string[] | null;
    is_featured?: string[] | null;
    is_published?: string[] | null;
  };
}
