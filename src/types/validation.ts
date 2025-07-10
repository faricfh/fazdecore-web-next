export interface ValidationError<T> {
  message?: string | null;
  errors?: Partial<Record<keyof T, string[]>>;
}
