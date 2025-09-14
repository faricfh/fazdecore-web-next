import PelangganService from "@features/admin/pelanggan/api/pelanggan.service";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { useFlashStore } from "@/stores/useFlashStore";
import { PelangganError } from "../types";

export default function useDeletePelanggan(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (id: number) => {
      return await PelangganService.delete(id);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Data berhasil dihapus");
      if (onDeleted) onDeleted();
    },
    onError: (error) => {
      const _error = error as AppError<PelangganError>;
      setFlash("error", "Gagal", "Data gagal dihapus");
      throw _error;
    },
  });
}

