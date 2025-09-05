import { useMutation } from "@tanstack/react-query";
import AuthService from "@features/auth/api/auth.service";
import { useAuthStore } from "@/stores/useAuthStore";
import { AppError } from "@/types/app";
import { AuthLogin, AuthLoginError } from "@/types/auth";
// import { StatusCode } from "@/constants/statusCodes";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";

export function useLogin<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  options?: { defaultField?: Path<TFieldValues> }
) {
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await AuthService.login(formData);
    },
    onSuccess: (data: AuthLogin) => {
      form.clearErrors();
      const { access_token, user } = data;
      login({ token: access_token!, user: user! });
    },
    onError: (error: AppError<AuthLoginError>) => {
      // Map any API error into form errors; fallback goes to root
      handleFormError(form, error, options);
    },
  });
}
