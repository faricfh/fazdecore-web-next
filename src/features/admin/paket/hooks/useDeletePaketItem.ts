import { useMutation } from "@tanstack/react-query";
import PaketService from "@features/admin/paket/api/paket.service";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export default function useDeletePaketItem(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: (id: number) => PaketService.deleteItem(id),
    onSuccess: () => {
      revalidatePublicPaths(["/", "/paket/[slug]"]);
      setFlash("success", "Berhasil", "Item berhasil dihapus");
      onDeleted?.();
    },
    onError: () => {
      setFlash("error", "Gagal", "Item gagal dihapus");
    },
  });
}
