import { useMutation } from "@tanstack/react-query";
import PenawaranService from "@features/admin/penawaran/api/penawaran.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PenawaranError } from "@features/admin/penawaran/types";

export function useUpsertPenawaran<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await PenawaranService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PenawaranError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

