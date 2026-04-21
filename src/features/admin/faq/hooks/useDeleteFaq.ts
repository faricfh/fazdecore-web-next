import { useMutation } from "@tanstack/react-query";
import FaqService from "@features/admin/faq/api/faq.service";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export default function useDeleteFaq(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: (id: number) => FaqService.delete(id),
    onSuccess: () => {
      revalidatePublicPaths(["/faq"]);
      setFlash("success", "Berhasil", "FAQ berhasil dihapus");
      onDeleted?.();
    },
    onError: () => {
      setFlash("error", "Gagal", "FAQ gagal dihapus");
    },
  });
}
