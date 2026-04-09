import { useMutation } from "@tanstack/react-query";
import GaleriService from "@features/admin/galeri/api/galeri.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { GaleriError } from "@features/admin/galeri/types";
import { revalidatePublicPaths } from "@/lib/revalidate";
import { useFlashStore } from "@/stores/useFlashStore";

export function useSaveGaleri<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await GaleriService.save(formData);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/galeri"]);
      setFlash("success", "Berhasil", "Gambar berhasil disimpan");
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<GaleriError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}
