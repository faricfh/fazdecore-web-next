import { useMutation } from "@tanstack/react-query";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { KategoriError } from "@features/admin/kategori/types";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useUpsertKategori<TFieldValues extends FieldValues>(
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
      return await KategoriService.save(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/dekorasi", "/kategori"]);
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Kategori berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<KategoriError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan kategori");
    },
  });
}