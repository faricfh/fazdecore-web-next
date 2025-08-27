import { useFlashStore } from "@/stores/useFlashStore";
import { useMutation } from "@tanstack/react-query";
import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import { AppError } from "@/types/app";
import { Pengaturan } from "@/types/pengaturan";
import { ValidationError } from "@/types/validation";
import { parseValidationErrors } from "@/utils/validation";
import { StatusCode } from "@/constants/statusCodes";

export default function useSavePengaturan(
  setErrors: React.Dispatch<Partial<Record<keyof Pengaturan, string>>>,
  options?: {
    onSuccessCallback?: () => void;
  }
) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await PengaturanService.updateAll(formData);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Pengaturan berhasil disimpan");
      options?.onSuccessCallback?.();
    },
    onError: (error) => {
      const _error = error as AppError<ValidationError<Pengaturan>>;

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
