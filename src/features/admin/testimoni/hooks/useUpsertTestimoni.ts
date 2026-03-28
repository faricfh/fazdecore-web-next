import { useMutation } from "@tanstack/react-query";
import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { TestimoniError } from "@features/admin/testimoni/types";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useUpsertTestimoni<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: {
    defaultField?: Path<TFieldValues>;
    onSuccess?: () => void;
    successMessage?: string;
    errorMessage?: string;
  }
) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await TestimoniService.save(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/testimoni"]);
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Testimoni berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<TestimoniError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan testimoni");
    },
  });
}
