import { useMutation } from "@tanstack/react-query";
import PermintaanService from "@features/admin/permintaan/api/permintaan.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PermintaanError } from "@features/admin/permintaan/types";

export function useUpsertPermintaan<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await PermintaanService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PermintaanError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

