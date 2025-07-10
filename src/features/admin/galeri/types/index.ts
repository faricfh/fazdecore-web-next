export interface GaleriErrorsMessage {
  gambar?: string;
}

export interface GaleriError {
  message?: string | null;
  errors?: {
    gambar?: string[] | null;
  };
}