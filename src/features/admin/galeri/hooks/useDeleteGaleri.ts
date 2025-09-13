import GaleriService from "@features/admin/galeri/api/galeri.service";
import { useFlashStore } from "@/stores/useFlashStore";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { GaleriError } from "../types";

export default function useDeleteGaleri(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (id: number) => {
      return await GaleriService.delete(id);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Data berhasil dihapus");
      if (onDeleted) onDeleted();
    },
    onError: (error) => {
      const _error = error as AppError<GaleriError>;
      setFlash("error", "Gagal", "Data gagal dihapus");
      throw _error;
    },
  });
}
