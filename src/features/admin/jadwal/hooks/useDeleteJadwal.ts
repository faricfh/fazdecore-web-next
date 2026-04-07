import { useMutation } from "@tanstack/react-query";
import JadwalService from "@features/admin/jadwal/api/jadwal.service";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";

export default function useDeleteJadwal(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: (id: number) => JadwalService.delete(id),
    onSuccess: () => {
      revalidatePublicPaths(["/"]);
      setFlash("success", "Berhasil", "Jadwal berhasil dihapus");
      onDeleted?.();
    },
    onError: () => {
      setFlash("error", "Gagal", "Jadwal gagal dihapus");
    },
  });
}
