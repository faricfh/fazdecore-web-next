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
