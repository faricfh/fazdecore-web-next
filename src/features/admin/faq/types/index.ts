export interface Faq {
  id?: number | null;
  pertanyaan?: string | null;
  jawaban?: string | null;
  urutan?: number | null;
}

export interface FaqFilter {
  page?: number | null;
  perPage?: number | null;
  search?: string | null;
  sort?: string | null;
}

export interface FaqError {
  message?: string | null;
  errors?: {
    pertanyaan?: string[] | null;
    jawaban?: string[] | null;
    urutan?: string[] | null;
  };
}
