export interface EventAcara {
  id?: number | null;
  id_pesanan?: number | null;
  kode_pesanan?: string | null;
  judul?: string | null;
  tanggal_mulai?: string | null;
  tanggal_selesai?: string | null;
  lokasi_text?: string | null;
  status?: string | null;
  catatan?: string | null;
}

export interface EventAcaraFilter {
  page?: number | null;
  perPage?: number | null;
  id_pesanan?: number | null;
  judul?: string | null;
  status?: string | null;
  sort?: string | null;
}

