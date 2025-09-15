export interface PembayaranErrorsMessage {
  id_pesanan?: string;
  metode?: string;
  jumlah?: string;
  tanggal_bayar?: string;
  status?: string;
  bukti_url?: string;
  keterangan?: string;
}

export interface PembayaranError {
  message?: string | null;
  errors?: {
    id_pesanan?: string[] | null;
    metode?: string[] | null;
    jumlah?: string[] | null;
    tanggal_bayar?: string[] | null;
    status?: string[] | null;
    bukti_url?: string[] | null;
    keterangan?: string[] | null;
  };
}

