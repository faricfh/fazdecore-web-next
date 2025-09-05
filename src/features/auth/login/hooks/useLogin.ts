import { useMutation } from "@tanstack/react-query";
import AuthService from "@features/auth/api/auth.service";
import { useAuthStore } from "@/stores/useAuthStore";
import { AppError } from "@/types/app";
import { AuthLogin, AuthLoginError } from "@/types/auth";
// import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { StatusCode } from "@/constants/statusCodes";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { handleFormError } from "@/lib/formError";

export function useLogin<TFieldValues extends FieldValues>(
  form: UseFormReturn<TFieldValues>,
  setIsRedirecting: React.Dispatch<React.SetStateAction<boolean>>,
  options?: { defaultField?: Path<TFieldValues> }
) {
  const { login } = useAuthStore();
  // const router = useRouter();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await AuthService.login(formData);
    },
    onSuccess: (data: AuthLogin) => {
      form.clearErrors();
      const { access_token, user } = data;
      login({ token: access_token!, user: user! });

      setIsRedirecting(true);

      setTimeout(() => {
        window.location.href = ROUTES.ADMIN.DASHBOARD;
        // router.push(ROUTES.ADMIN.DASHBOARD);
      }, 2000);
    },
    onError: (error: AppError<AuthLoginError>) => {
      if (
        error?.status == StatusCode.UNPROCESSABLE_ENTITY ||
        error?.status == StatusCode.UNAUTHORIZED
      ) {
        handleFormError(form, error, options);
      } else {
        throw error;
      }
    },
  });
}
