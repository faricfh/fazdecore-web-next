import { useMutation } from "@tanstack/react-query";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { KategoriError } from "@features/admin/kategori/types";

export function useUpsertKategori<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await KategoriService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<KategoriError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

