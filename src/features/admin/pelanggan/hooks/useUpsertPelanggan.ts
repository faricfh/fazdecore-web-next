import { useMutation } from "@tanstack/react-query";
import PelangganService from "@features/admin/pelanggan/api/pelanggan.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PelangganError } from "@features/admin/pelanggan/types";
import { useFlashStore } from "@/stores/useFlashStore";

export function useUpsertPelanggan<TFieldValues extends FieldValues>(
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
      return await PelangganService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Pelanggan berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PelangganError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan pelanggan");
    },
  });
}