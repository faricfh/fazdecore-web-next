import { useMutation } from "@tanstack/react-query";
import TagService from "@features/admin/tag/api/tag.service";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export default function useDeleteTag(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: (id: number) => TagService.delete(id),
    onSuccess: () => {
      revalidatePublicPaths(["/dekorasi", "/dekorasi/[slug]"]);
      setFlash("success", "Berhasil", "Tag berhasil dihapus");
      onDeleted?.();
    },
    onError: () => {
      setFlash("error", "Gagal", "Tag gagal dihapus");
    },
  });
}
