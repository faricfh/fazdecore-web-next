import { useMutation } from "@tanstack/react-query";
import KomentarService from "@features/admin/komentar/api/komentar.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { KomentarError } from "@features/admin/komentar/types";

export function useUpsertKomentar<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await KomentarService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<KomentarError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

