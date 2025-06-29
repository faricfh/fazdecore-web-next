import { ROUTES } from "@/constants/routes";
import ProdukService from "@/services/ProdukService";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { ProdukError, ProdukErrorsMessage } from "../types";
import { useRouter } from "next/navigation";

export default function useSaveProduk(
  setErrors: React.Dispatch<
    React.SetStateAction<ProdukErrorsMessage | undefined>
  >
) {
  const router = useRouter();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await ProdukService.save(formData);
    },
    onSuccess: () => {
      router.push(ROUTES.ADMIN.PRODUK);
    },
    onError: (error) => {
      const _error = error as AppError;

      if (_error?.status == 422) {
        const _errorData = _error.data as ProdukError;
        setErrors({
          nama: _errorData.errors?.nama?.[0] || "",
          harga: _errorData.errors?.harga?.[0] || "",
          id_kategori: _errorData.errors?.id_kategori?.[0] || "",
          deskripsi: _errorData.errors?.deskripsi?.[0] || "",
          gambar: _errorData.errors?.gambar?.[0] || "",
        });
      } else {
        throw _error;
      }
    },
  });
}
