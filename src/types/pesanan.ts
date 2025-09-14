export type PesananStatus = string | null;

export interface PesananItem {
  id?: number | null;
  id_pesanan?: number | null;
  id_produk?: number | null;
  nama_produk?: string | null;
  nama_item?: string | null;
  deskripsi?: string | null;
  qty?: number | null;
  harga_satuan?: number | null;
  total?: number | null;
}

export interface Pesanan {
  id?: number | null;
  kode?: string | null;
  id_pelanggan?: number | null;
  nama_pelanggan?: string | null;
  id_penawaran?: number | null;
  nomor_penawaran?: string | null;
  subtotal?: number | null;
  diskon?: number | null;
  pajak?: number | null;
  total?: number | null;
  status?: PesananStatus;
  catatan?: string | null;
  items?: PesananItem[] | null;
}

export interface PesananFilter {
  page?: number | null;
  perPage?: number | null;
  id_pelanggan?: number | null;
  kode?: string | null;
  status?: string | null;
  sort?: string | null;
}

