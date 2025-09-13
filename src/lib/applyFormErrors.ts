// src/lib/applyFormErrors.ts
import type { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";

export function applyFormErrors<
  TFieldValues extends FieldValues,
  D extends { errors?: Partial<Record<string, string[] | null>> | undefined; message?: string | null }
>(
  form: UseFormReturn<TFieldValues>,
  error: AppError<D>,
  opts?: {
    fieldMap?: Partial<Record<string, Path<TFieldValues>>>;
    rootKey?: "root" | Path<TFieldValues>;
    fallbackMessage?: string;
  }
) {
  const {
    fieldMap = {},
    rootKey = "root",
    fallbackMessage = "Terjadi kesalahan. Coba lagi.",
  } = opts ?? {};

  const status = error.status;
  const data = error.data;

  // 1. Laravel validation errors (422)
  if (status === 422 && data?.errors) {
    Object.entries(data.errors as Record<string, string[] | null>).forEach(([serverField, msgs]) => {
      const message = Array.isArray(msgs) ? (msgs[0] ?? "Tidak valid") : "Tidak valid";
      const formField =
        (fieldMap[serverField] ?? serverField) as Path<TFieldValues>;

      if (formField in form.getValues()) {
        form.setError(formField, {
          type: "server",
          message,
        });
      } else {
        form.setError(rootKey as Path<TFieldValues>, {
          type: "server",
          message,
        });
      }
    });

    if (data.message) {
      form.setError(rootKey as Path<TFieldValues>, {
        type: "server",
        message: data.message,
      });
    }
    return;
  }

  // 2. Unauthorized (401) atau pesan umum
  if (error.message) {
    form.setError(rootKey as Path<TFieldValues>, {
      type: "server",
      message: error.message,
    });
    return;
  }

  // 3. Fallback
  form.setError(rootKey as Path<TFieldValues>, {
    type: "server",
    message: fallbackMessage,
  });
}
