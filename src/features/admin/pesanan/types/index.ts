export interface PesananErrorsMessage {
  kode?: string;
  id_pelanggan?: string;
  id_penawaran?: string;
  subtotal?: string;
  diskon?: string;
  pajak?: string;
  total?: string;
  status?: string;
  catatan?: string;
  "items.*.id_produk"?: string;
  "items.*.nama_item"?: string;
  "items.*.qty"?: string;
  "items.*.harga_satuan"?: string;
  "items.*.total"?: string;
}

export interface PesananError {
  message?: string | null;
  errors?: {
    kode?: string[] | null;
    id_pelanggan?: string[] | null;
    id_penawaran?: string[] | null;
    subtotal?: string[] | null;
    diskon?: string[] | null;
    pajak?: string[] | null;
    total?: string[] | null;
    status?: string[] | null;
    catatan?: string[] | null;
    [key: string]: string[] | null | undefined; // allow dynamic item keys
  };
}

