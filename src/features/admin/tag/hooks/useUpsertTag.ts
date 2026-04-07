import { useMutation } from "@tanstack/react-query";
import TagService from "@features/admin/tag/api/tag.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { TagError } from "@features/admin/tag/types";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useUpsertTag<TFieldValues extends FieldValues>(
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
      return await TagService.save(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/dekorasi", "/dekorasi/[slug]"]);
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Tag berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<TagError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan tag");
    },
  });
}
