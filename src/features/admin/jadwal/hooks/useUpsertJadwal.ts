import { useMutation } from "@tanstack/react-query";
import JadwalService from "@features/admin/jadwal/api/jadwal.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { JadwalError } from "@features/admin/jadwal/types";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useUpsertJadwal<TFieldValues extends FieldValues>(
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
    mutationFn: async (body: Record<string, unknown>) => {
      return await JadwalService.save(body);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/"]);
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Jadwal berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<JadwalError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan jadwal");
    },
  });
}
