import { useMutation } from "@tanstack/react-query";
import PenawaranService from "@features/admin/penawaran/api/penawaran.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PenawaranError } from "@features/admin/penawaran/types";
import { useFlashStore } from "@/stores/useFlashStore";

export function useUpsertPenawaran<TFieldValues extends FieldValues>(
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
      return await PenawaranService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Penawaran berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PenawaranError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan penawaran");
    },
  });
}