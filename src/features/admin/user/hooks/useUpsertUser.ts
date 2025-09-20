import { useMutation } from "@tanstack/react-query";
import UserService from "@features/admin/user/api/user.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { UserError } from "@features/admin/user/types";
import { useFlashStore } from "@/stores/useFlashStore";

export function useUpsertUser<TFieldValues extends FieldValues>(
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
      return await UserService.save(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      setFlash("success", "Berhasil", opts?.successMessage ?? "User berhasil disimpan");
      opts?.onSuccess?.();
    },
    onError: (error: AppError<UserError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
      setFlash("error", "Gagal", opts?.errorMessage ?? "Terjadi kesalahan saat menyimpan user");
    },
  });
}