import { useMutation } from "@tanstack/react-query";
import PelangganService from "@features/admin/pelanggan/api/pelanggan.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PelangganError } from "@features/admin/pelanggan/types";

export function useUpsertPelanggan<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await PelangganService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PelangganError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

