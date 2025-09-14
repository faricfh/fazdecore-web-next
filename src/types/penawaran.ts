export type PenawaranStatus = string | null; // backend may validate specific values

export interface PenawaranItem {
  id?: number | null;
  id_penawaran?: number | null;
  id_produk?: number | null;
  nama_produk?: string | null;
  nama_item?: string | null;
  deskripsi?: string | null;
  qty?: number | null;
  harga_satuan?: number | null;
  total?: number | null;
}

export interface Penawaran {
  id?: number | null;
  nomor?: string | null;
  id_pelanggan?: number | null;
  nama_pelanggan?: string | null;
  id_permintaan?: number | null;
  subtotal?: number | null;
  diskon?: number | null;
  pajak?: number | null;
  total?: number | null;
  status?: PenawaranStatus;
  file_pdf?: string | null;
  items?: PenawaranItem[] | null;
}

export interface PenawaranFilter {
  page?: number | null;
  perPage?: number | null;
  id_pelanggan?: number | null;
  nomor?: string | null;
  status?: string | null;
  sort?: string | null;
}

