import { useMutation } from "@tanstack/react-query";
import ProdukService from "@features/admin/produk/api/produk.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { ProdukError } from "@features/admin/produk/types";

export function useUpsertProduk<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await ProdukService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<ProdukError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}
