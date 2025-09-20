import { useMutation } from "@tanstack/react-query";
import PesananService from "@features/admin/pesanan/api/pesanan.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PesananError } from "@features/admin/pesanan/types";
import { useFlashStore } from "@/stores/useFlashStore";

export function useUpsertPesanan<TFieldValues extends FieldValues>(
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
      return await PesananService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Pesanan berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PesananError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan pesanan");
    },
  });
}