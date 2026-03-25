import { useMutation } from "@tanstack/react-query";
import TagService from "@features/admin/tag/api/tag.service";
import { useFlashStore } from "@/stores/useFlashStore";

export default function useDeleteTag(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: (id: number) => TagService.delete(id),
    onSuccess: () => {
      setFlash("success", "Berhasil", "Tag berhasil dihapus");
      onDeleted?.();
    },
    onError: () => {
      setFlash("error", "Gagal", "Tag gagal dihapus");
    },
  });
}
