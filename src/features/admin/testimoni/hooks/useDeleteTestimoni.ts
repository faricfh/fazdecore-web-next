import { useMutation } from "@tanstack/react-query";
import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import { useFlashStore } from "@/stores/useFlashStore";

export default function useDeleteTestimoni(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: (id: number) => TestimoniService.delete(id),
    onSuccess: () => {
      setFlash("success", "Berhasil", "Testimoni berhasil dihapus");
      onDeleted?.();
    },
    onError: () => {
      setFlash("error", "Gagal", "Testimoni gagal dihapus");
    },
  });
}
