import { useMutation } from "@tanstack/react-query";
import PermintaanService from "@features/admin/permintaan/api/permintaan.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PermintaanError } from "@features/admin/permintaan/types";
import { useFlashStore } from "@/stores/useFlashStore";

export function useUpsertPermintaan<TFieldValues extends FieldValues>(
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
      return await PermintaanService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Permintaan berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PermintaanError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan permintaan");
    },
  });
}