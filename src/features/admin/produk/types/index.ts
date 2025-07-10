export interface ProdukErrorsMessage {
  nama?: string;
  harga?: string;
  id_kategori?: string;
  deskripsi?: string;
  gambar?: string;
}

export interface ProdukError {
  message?: string | null;
  errors?: {
    nama?: string[] | null;
    harga?: string[] | null;
    id_kategori?: string[] | null;
    deskripsi?: string[] | null;
    gambar?: string[] | null;
  };
}