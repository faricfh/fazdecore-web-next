export interface PengaturanErrorsMessage {
  no_whatsapp?: string;
  hero_text?: string;
  id_kategori?: string;
  deskripsi?: string;
  gambar?: string;
}

export interface PengaturanError {
  message?: string | null;
  errors?: {
    nama?: string[] | null;
    harga?: string[] | null;
    id_kategori?: string[] | null;
    deskripsi?: string[] | null;
    gambar?: string[] | null;
  };
}