export interface EventAcaraErrorsMessage {
  id_pesanan?: string;
  judul?: string;
  tanggal_mulai?: string;
  tanggal_selesai?: string;
  lokasi_text?: string;
  status?: string;
  catatan?: string;
}

export interface EventAcaraError {
  message?: string | null;
  errors?: {
    id_pesanan?: string[] | null;
    judul?: string[] | null;
    tanggal_mulai?: string[] | null;
    tanggal_selesai?: string[] | null;
    lokasi_text?: string[] | null;
    status?: string[] | null;
    catatan?: string[] | null;
  };
}

