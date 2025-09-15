export interface PenawaranErrorsMessage {
  nomor?: string;
  id_pelanggan?: string;
  subtotal?: string;
  diskon?: string;
  pajak?: string;
  total?: string;
  status?: string;
  "items.*.id_produk"?: string;
  "items.*.nama_item"?: string;
  "items.*.qty"?: string;
  "items.*.harga_satuan"?: string;
  "items.*.total"?: string;
}

export interface PenawaranError {
  message?: string | null;
  errors?: {
    nomor?: string[] | null;
    id_pelanggan?: string[] | null;
    subtotal?: string[] | null;
    diskon?: string[] | null;
    pajak?: string[] | null;
    total?: string[] | null;
    status?: string[] | null;
    [key: string]: string[] | null | undefined; // allow dynamic item keys
  };
}

