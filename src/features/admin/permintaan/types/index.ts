export interface PermintaanErrorsMessage {
  id_user?: string;
  id_pelanggan?: string;
  channel?: string;
  sumber?: string;
  tanggal_event?: string;
  lokasi_text?: string;
  perkiraan_budget?: string;
  catatan?: string;
  status?: string;
}

export interface PermintaanError {
  message?: string | null;
  errors?: {
    id_user?: string[] | null;
    id_pelanggan?: string[] | null;
    channel?: string[] | null;
    sumber?: string[] | null;
    tanggal_event?: string[] | null;
    lokasi_text?: string[] | null;
    perkiraan_budget?: string[] | null;
    catatan?: string[] | null;
    status?: string[] | null;
  };
}

