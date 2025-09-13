import { useFlashStore } from "@/stores/useFlashStore";
import { useMutation } from "@tanstack/react-query";
import UserService from "@features/admin/user/api/user.service";
import { AppError } from "@/types/app";
import { User } from "@/types/user";
import { ValidationError } from "@/types/validation";
import { parseValidationErrors } from "@/utils/validation";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { StatusCode } from "@/constants/statusCodes";
import { SetPassword } from "../types/set-password";

export default function useSetPasswordUser(
  setErrors: React.Dispatch<Partial<Record<keyof SetPassword, string>>>
) {
  const router = useRouter();
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await UserService.resetPassword(formData);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Password berhasil diatur ulang");
      router.push(ROUTES.ADMIN.USER);
    },
    onError: (error) => {
      const _error = error as AppError<ValidationError<User>>;

      if (_error?.status === StatusCode.UNPROCESSABLE_ENTITY) {
        setFlash(
          "error",
          "Validasi Gagal",
          "Periksa kembali data yang Anda masukkan"
        );
        setErrors(parseValidationErrors(_error.data));
      } else {
        setFlash(
          "error",
          "Terjadi Kesalahan",
          _error.message || "Gagal memproses data."
        );
        throw _error;
      }
    },
  });
}
