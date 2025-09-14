export type PembayaranStatus = string | null;

export interface Pembayaran {
  id?: number | null;
  id_pesanan?: number | null;
  kode_pesanan?: string | null;
  metode?: string | null;
  jumlah?: number | null;
  tanggal_bayar?: string | null; // ISO date
  status?: PembayaranStatus;
  bukti_url?: string | null;
  keterangan?: string | null;
}

export interface PembayaranFilter {
  page?: number | null;
  perPage?: number | null;
  id_pesanan?: number | null;
  metode?: string | null;
  status?: string | null;
  sort?: string | null;
}

