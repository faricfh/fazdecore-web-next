import { ROUTES } from "@/constants/routes";
import ProdukService from "@/services/ProdukService";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { ProdukError, ProdukErrorsMessage } from "../types";
import { useRouter } from "next/navigation";
import { mapValidationErrors } from "@/utils/validation";

export default function useSaveProduk(
  setErrors: React.Dispatch<React.SetStateAction<ProdukErrorsMessage>>
) {
  const router = useRouter();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return await ProdukService.save(formData);
    },
    onSuccess: () => router.push(ROUTES.ADMIN.PRODUK),
    onError: (error) => {
      const _error = error as AppError;

      if (_error?.status == 422) {
        const _errorData = _error.data as ProdukError;
        setErrors(mapValidationErrors(_errorData.errors));
      } else {
        throw _error;
      }
    },
  });
}
