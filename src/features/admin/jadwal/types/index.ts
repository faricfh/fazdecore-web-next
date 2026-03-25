export type JadwalStatus = "tersedia" | "terpesan" | "blokir";

export interface Jadwal {
  id?: number | null;
  tanggal?: string | null;
  status?: JadwalStatus | null;
  catatan?: string | null;
}

export interface JadwalFilter {
  page?: number | null;
  perPage?: number | null;
  status?: JadwalStatus | null;
  dari?: string | null;
  sampai?: string | null;
  bulan?: number | null;
  tahun?: number | null;
  sort?: string | null;
}

export interface JadwalError {
  message?: string | null;
  errors?: {
    tanggal?: string[] | null;
    status?: string[] | null;
    catatan?: string[] | null;
  };
}
