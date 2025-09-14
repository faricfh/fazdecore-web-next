export interface PelangganErrorsMessage {
  nama?: string;
  email?: string;
  telepon?: string;
  alamat_text?: string;
  catatan?: string;
}

export interface PelangganError {
  message?: string | null;
  errors?: {
    nama?: string[] | null;
    email?: string[] | null;
    telepon?: string[] | null;
    alamat_text?: string[] | null;
    catatan?: string[] | null;
  };
}

