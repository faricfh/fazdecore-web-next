import KomentarService from "@features/admin/komentar/api/komentar.service";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { useFlashStore } from "@/stores/useFlashStore";

export default function useDeleteKomentar(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (id: number) => {
      return await KomentarService.delete(id);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Data berhasil dihapus");
      if (onDeleted) onDeleted();
    },
    onError: (error) => {
      const _error = error as AppError<unknown>;
      setFlash("error", "Gagal", "Data gagal dihapus");
      throw _error;
    },
  });
}

