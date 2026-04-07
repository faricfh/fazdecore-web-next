import { useMutation } from "@tanstack/react-query";
import ProdukService from "@features/admin/produk/api/produk.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { ProdukError } from "@features/admin/produk/types";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useUpsertProduk<TFieldValues extends FieldValues>(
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
      return await ProdukService.save(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/dekorasi", "/dekorasi/[slug]"]);
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Produk berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<ProdukError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan produk");
    },
  });
}