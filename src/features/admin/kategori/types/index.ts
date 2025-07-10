export interface KategoriErrorsMessage {
  gambar?: string;
  nama?: string;
}

export interface KategoriError {
  message?: string | null;
  errors?: {
    gambar?: string[] | null;
    nama?: string[] | null;
  };
}