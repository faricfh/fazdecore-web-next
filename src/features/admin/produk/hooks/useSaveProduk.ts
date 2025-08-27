import { ROUTES } from "@/constants/routes";
import ProdukService from "@features/admin/produk/api/produk.service";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { ProdukError, ProdukErrorsMessage } from "../types";
import { useRouter } from "next/navigation";
import { mapValidationErrors } from "@/utils/validation";
import { useFlashStore } from "@/stores/useFlashStore";
import { StatusCode } from "@/constants/statusCodes";

export default function useSaveProduk(
  setErrors: React.Dispatch<React.SetStateAction<ProdukErrorsMessage>>
) {
  const router = useRouter();
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await ProdukService.save(formData);
    },
    onSuccess: () => {
      // useFlashStore.getState().setFlash("success", "Berhasil", "Produk berhasil disimpan");
      setFlash("success", "Berhasil", "Produk berhasil disimpan");
      router.push(ROUTES.ADMIN.PRODUK);
    },
    onError: (error) => {
      const _error = error as AppError<ProdukError>;

      if (_error?.status == StatusCode.UNPROCESSABLE_ENTITY) {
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
