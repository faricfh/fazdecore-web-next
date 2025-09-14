export interface Pelanggan {
  id?: number | null;
  nama?: string | null;
  email?: string | null;
  telepon?: string | null;
  alamat_text?: string | null;
  catatan?: string | null;
}

export interface PelangganFilter {
  page?: number | null;
  perPage?: number | null;
  nama?: string | null;
  email?: string | null;
  telepon?: string | null;
  sort?: string | null;
}

