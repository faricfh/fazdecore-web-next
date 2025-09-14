export interface Komentar {
  id?: number | null;
  nama?: string | null;
  email?: string | null;
  isi?: string | null;
  status?: string | null;
}

export interface KomentarFilter {
  page?: number | null;
  perPage?: number | null;
  nama?: string | null;
  email?: string | null;
  status?: string | null;
  sort?: string | null;
}

