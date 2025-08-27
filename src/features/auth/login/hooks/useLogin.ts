import { useMutation } from "@tanstack/react-query";
import AuthService from "@features/auth/api/auth.service";
import { useAuthStore } from "@/stores/useAuthStore";
import { AppError } from "@/types/app";
import { AuthLogin, AuthLoginError } from "@/types/auth";
// import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { StatusCode } from "@/constants/statusCodes";

export function useLogin(
  setErrors: React.Dispatch<
    React.SetStateAction<{ username: string; password: string }>
  >,
  setIsRedirecting: React.Dispatch<React.SetStateAction<boolean>>
) {
  const { login } = useAuthStore();
  // const router = useRouter();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await AuthService.login(formData);
    },
    onSuccess: (data) => {
      setErrors({ username: "", password: "" });
      const _data = data as AuthLogin;
      const { access_token, user } = _data;
      login({ token: access_token!, user: user! });

      setIsRedirecting(true);

      setTimeout(() => {
        window.location.href = ROUTES.ADMIN.DASHBOARD;
        // router.push(ROUTES.ADMIN.DASHBOARD);
      }, 2000);
    },
    onError: (error) => {
      const _error = error as AppError<AuthLoginError>;

      if (_error?.status == StatusCode.UNPROCESSABLE_ENTITY) {
        const _errorData = _error.data;
        setErrors({
          username: _errorData?.errors?.username?.[0] || "",
          password: _errorData?.errors?.password?.[0] || "",
        });
      } else if (_error?.status == StatusCode.UNAUTHORIZED) {
        setErrors({
          username: "",
          password: _error.message || "",
        });
      } else {
        throw _error;
      }
    },
  });
}
