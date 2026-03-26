import { useMutation } from "@tanstack/react-query";
import PaketService from "@features/admin/paket/api/paket.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { PaketItemError } from "@features/admin/paket/types";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export function useUpsertPaketItem<TFieldValues extends FieldValues>(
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
      return await PaketService.saveItem(body);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/paket/[slug]"]);
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "Item berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<PaketItemError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan item");
    },
  });
}
