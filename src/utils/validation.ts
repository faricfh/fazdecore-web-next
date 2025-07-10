import { ValidationErrorSchema } from "@/lib/validation";

export function mapValidationErrors(
  errors?: Record<string, string[] | null | undefined>
): Record<string, string> {
  const mapped: Record<string, string> = {};

  if (!errors) return mapped;

  for (const [key, messages] of Object.entries(errors)) {
    mapped[key] = messages?.[0] || "";
  }

  return mapped;
}

export function parseValidationErrors(json: unknown): Record<string, string> {
  const result = ValidationErrorSchema.safeParse(json);
  if (!result.success) return {};

  const formattedErrors: Record<string, string> = {};
  for (const key in result.data.errors) {
    formattedErrors[key] = result.data.errors[key][0];
  }
  return formattedErrors;
}
