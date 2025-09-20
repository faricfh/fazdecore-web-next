import { useMutation } from "@tanstack/react-query";
import PembayaranService from "@features/admin/pembayaran/api/pembayaran.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PembayaranError } from "@features/admin/pembayaran/types";
import { useFlashStore } from "@/stores/useFlashStore";

export function useUpsertPembayaran<TFieldValues extends FieldValues>(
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
      return await PembayaranService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Pembayaran berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PembayaranError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan pembayaran");
    },
  });
}