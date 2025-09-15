export interface KomentarErrorsMessage {
  nama?: string;
  email?: string;
  isi?: string;
  status?: string;
}

export interface KomentarError {
  message?: string | null;
  errors?: {
    nama?: string[] | null;
    email?: string[] | null;
    isi?: string[] | null;
    status?: string[] | null;
  };
}

