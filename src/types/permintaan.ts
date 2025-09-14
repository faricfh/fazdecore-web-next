export type PermintaanStatus = "draft" | "ditinjau" | "ditolak" | "diproses";

export interface Permintaan {
  id?: number | null;
  id_user?: number | null;
  nama_user?: string | null;
  id_pelanggan?: number | null;
  nama_pelanggan?: string | null;
  channel?: string | null;
  sumber?: string | null;
  tanggal_event?: string | null; // ISO date
  lokasi_text?: string | null;
  perkiraan_budget?: number | null;
  catatan?: string | null;
  status?: PermintaanStatus | null;
}

export interface PermintaanFilter {
  page?: number | null;
  perPage?: number | null;
  id_pelanggan?: number | null;
  channel?: string | null;
  sumber?: string | null;
  status?: PermintaanStatus | null;
  sort?: string | null;
}

