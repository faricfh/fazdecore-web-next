export interface Tag {
  id?: number | null;
  slug?: string | null;
  nama?: string | null;
}

export interface TagFilter {
  page?: number | null;
  perPage?: number | null;
  search?: string | null;
  sort?: string | null;
}

export interface TagError {
  message?: string | null;
  errors?: {
    nama?: string[] | null;
    slug?: string[] | null;
  };
}
