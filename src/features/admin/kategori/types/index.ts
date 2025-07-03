export interface KategoriErrorsMessage {
  gambar?: string;
  nama?: string;
}

export interface KategoriError {
  message?: string | null;
  errors?: {
    gambar?: Array<string> | null;
    nama?: Array<string> | null;
  };
}