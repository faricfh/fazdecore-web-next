import ProdukService from "@features/admin/produk/api/produk.service";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { ProdukError } from "../types";
import { useFlashStore } from "@/stores/useFlashStore";

export default function useDeleteProduk(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (id: number) => {
      return await ProdukService.delete(id);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Data berhasil dihapus");
      if (onDeleted) onDeleted();
    },
    onError: (error) => {
      const _error = error as AppError<ProdukError>;
      setFlash("error", "Gagal", "Data gagal dihapus");
      throw _error;
    },
  });
}
