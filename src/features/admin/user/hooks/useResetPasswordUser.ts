import { useMutation } from "@tanstack/react-query";
import UserService from "@features/admin/user/api/user.service";
import { AppError } from "@/types/app";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";
import type { ResetPasswordError } from "@features/admin/user/types";

export function useResetPasswordUser<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  opts?: { defaultField?: Path<TFieldValues>; onSuccess?: () => void }
) {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await UserService.resetPassword(formData);
    },
    onSuccess: () => {
      form.clearErrors();
      opts?.onSuccess?.();
    },
    onError: (error: AppError<ResetPasswordError>) => {
      handleFormError(form, error, { defaultField: opts?.defaultField });
    },
  });
}

