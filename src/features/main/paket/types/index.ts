export interface PaketItem {
  id: string;
  nama: string;
  deskripsi?: string;
  harga_min: number;
  harga_max: number;
  harga_min_label: string;
  harga_max_label: string;
  gambar?: string;
  urutan: number;
  is_aktif: boolean;
  tampil_di_beranda: boolean;
}
