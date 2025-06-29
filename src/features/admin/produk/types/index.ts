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
    nama?: Array<string> | null;
    harga?: Array<string> | null;
    id_kategori?: Array<string> | null;
    deskripsi?: Array<string> | null;
    gambar?: Array<string> | null;
  };
}