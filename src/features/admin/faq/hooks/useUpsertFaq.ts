import { useMutation } from "@tanstack/react-query";
import FaqService from "@features/admin/faq/api/faq.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { FaqError } from "@features/admin/faq/types";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useUpsertFaq<TFieldValues extends FieldValues>(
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
      return await FaqService.save(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/faq"]);
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "FAQ berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<FaqError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan FAQ");
    },
  });
}
