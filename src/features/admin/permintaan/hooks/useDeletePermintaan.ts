import PermintaanService from "@features/admin/permintaan/api/permintaan.service";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { useFlashStore } from "@/stores/useFlashStore";
import { PermintaanError } from "../types";

export default function useDeletePermintaan(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (id: number) => {
      return await PermintaanService.delete(id);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Data berhasil dihapus");
      if (onDeleted) onDeleted();
    },
    onError: (error) => {
      const _error = error as AppError<PermintaanError>;
      setFlash("error", "Gagal", "Data gagal dihapus");
      throw _error;
    },
  });
}

