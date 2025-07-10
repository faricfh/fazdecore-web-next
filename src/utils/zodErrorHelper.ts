import { ZodError } from "zod";

export function mapZodErrors<T extends object>(
  error: ZodError
): Partial<Record<keyof T, string>> {
  const errors: Partial<Record<keyof T, string>> = {};

  error.issues.forEach((issue) => {
    const field = issue.path[0] as keyof T;
    errors[field] = issue.message;
  });

  return errors;
}
