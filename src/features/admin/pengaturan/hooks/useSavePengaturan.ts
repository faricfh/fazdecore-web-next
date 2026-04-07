import { useMutation } from "@tanstack/react-query";
import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

type PengaturanError = {
  errors?: Record<string, string[] | null>;
  message?: string | null;
};

export function useSavePengaturan<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await PengaturanService.updateAll(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/dekorasi", "/dekorasi/[slug]", "/paket", "/paket/[slug]", "/galeri", "/kategori", "/testimoni", "/layanan"]);
      form.clearErrors();
      setFlash("success", "Berhasil", "Pengaturan berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PengaturanError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}
