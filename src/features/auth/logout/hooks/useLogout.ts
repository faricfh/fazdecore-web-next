import { useMutation } from "@tanstack/react-query";
import AuthService from "@features/auth/api/auth.service";
import { useAuthStore } from "@/stores/useAuthStore";
import { AppError } from "@/types/app";
import { AuthLogoutError } from "@/types/auth";
import { ROUTES } from "@/constants/routes";
import { StatusCode } from "@/constants/statusCodes";

export function useLogout() {
  const { logout } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      return await AuthService.logout();
    },
    onSuccess: () => {
      logout();

      setTimeout(() => {
        window.location.href = ROUTES.LOGIN;
      }, 2000);
    },
    onError: (error) => {
      const _error = error as AppError<AuthLogoutError>;

      if (_error?.status == StatusCode.UNAUTHORIZED) {
        throw new Error(_error.message || "Unauthorized");
      } else {
        throw _error;
      }
    },
  });
}
