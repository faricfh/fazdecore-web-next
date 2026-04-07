import { useMutation } from "@tanstack/react-query";
import GaleriService from "@features/admin/galeri/api/galeri.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { GaleriError } from "@features/admin/galeri/types";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useSaveGaleri<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await GaleriService.save(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/galeri"]);
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<GaleriError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}
