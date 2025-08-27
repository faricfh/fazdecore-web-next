import { KategoriError, KategoriErrorsMessage } from "../types";
import { useFlashStore } from "@/stores/useFlashStore";
import { useMutation } from "@tanstack/react-query";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { ROUTES } from "@/constants/routes";
import { AppError } from "@/types/app";
import { mapValidationErrors } from "@/utils/validation";
import { useRouter } from "next/navigation";
import { StatusCode } from "@/constants/statusCodes";

export default function useSaveKategori(
  setErrors: React.Dispatch<React.SetStateAction<KategoriErrorsMessage>>
) {
  const router = useRouter();
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await KategoriService.save(formData);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Kategori berhasil disimpan");
      router.push(ROUTES.ADMIN.KATEGORI);
    },
    onError: (error) => {
      const _error = error as AppError<KategoriError>;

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
