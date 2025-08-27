import { GaleriError, GaleriErrorsMessage } from "../types";
import { useFlashStore } from "@/stores/useFlashStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import GaleriService from "@features/admin/galeri/api/galeri.service";
// import { ROUTES } from "@/constants/routes";
import { AppError } from "@/types/app";
import { mapValidationErrors } from "@/utils/validation";
import { StatusCode } from "@/constants/statusCodes";
// import { useRouter } from "next/navigation";

export default function useSaveGaleri(
  setErrors: React.Dispatch<React.SetStateAction<GaleriErrorsMessage>>,
  options?: {
    onSuccessCallback?: () => void;
  }
) {
  // const router = useRouter();
  const queryClient = useQueryClient();
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await GaleriService.save(formData);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Galeri berhasil disimpan");
      // router.push(ROUTES.ADMIN.GALERI);
      queryClient.invalidateQueries({ queryKey: ["admin-list-galeri"] })
      options?.onSuccessCallback?.();
    },
    onError: (error) => {
      const _error = error as AppError<GaleriError>;

      if (_error?.status === StatusCode.UNPROCESSABLE_ENTITY) {
        const _errorData = _error.data;
        setFlash(
          "error",
          "Validasi Gagal",
          "Periksa kembali data yang Anda masukkan"
        );
        setErrors(mapValidationErrors(_errorData?.errors));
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
