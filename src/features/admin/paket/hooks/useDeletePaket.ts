import { useMutation } from "@tanstack/react-query";
import PaketService from "@features/admin/paket/api/paket.service";
import { useFlashStore } from "@/stores/useFlashStore";

export default function useDeletePaket(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: (id: number) => PaketService.delete(id),
    onSuccess: () => {
      setFlash("success", "Berhasil", "Paket berhasil dihapus");
      onDeleted?.();
    },
    onError: () => {
      setFlash("error", "Gagal", "Paket gagal dihapus");
    },
  });
}
