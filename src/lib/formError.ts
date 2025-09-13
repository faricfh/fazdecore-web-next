import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { AppError } from "@/types/app";
import { StatusCode } from "@/constants/statusCodes";

type ErrorBag = Record<string, string[] | null>;

export function handleFormError<
  TFieldValues extends FieldValues,
  D extends { errors?: Partial<ErrorBag> | undefined; message?: string | null }
>(
  form: UseFormReturn<TFieldValues>,
  appError: AppError<D>,
  options?: { defaultField?: Path<TFieldValues> }
) {
  const status = appError?.status;
  const data = appError?.data;

  // Validation errors (422): map field errors
  if (status === StatusCode.UNPROCESSABLE_ENTITY) {
    const errors = data?.errors;
    if (errors && typeof errors === "object") {
      Object.entries(errors as Record<string, string[] | null>).forEach(
        ([field, messages]) => {
          const message = Array.isArray(messages) ? messages[0] ?? undefined : undefined;
          if (message) {
            form.setError(field as Path<TFieldValues>, {
              type: "server",
              message,
            });
          }
        }
      );
      return;
    }
  }

  // Unauthorized (401): push message to a sensible default field
  if (status === StatusCode.UNAUTHORIZED) {
    const defaultField = options?.defaultField ?? ("password" as Path<TFieldValues>);
    form.setError(defaultField, {
      type: "server",
      message: appError?.message || "Tidak diizinkan",
    });
    return;
  }

  // Fallback: push to root if present; otherwise throw to be handled upstream
  form.setError("root" as Path<TFieldValues>, {
    type: "server",
    message: appError?.message || "Terjadi kesalahan",
  });
}

export { handleFormError as pushFormError };
