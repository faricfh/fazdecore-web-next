import KategoriService from "@features/admin/kategori/api/kategori.service";
import { useFlashStore } from "@/stores/useFlashStore";
import { revalidatePublicPaths } from "@/lib/revalidate";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { KategoriError } from "../types";

export default function useDeleteKategori(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (id: number) => {
      return await KategoriService.delete(id);
    },
    onSuccess: () => {
      revalidatePublicPaths(["/", "/dekorasi", "/kategori"]);
      setFlash("success", "Berhasil", "Data berhasil dihapus");
      if (onDeleted) onDeleted();
    },
    onError: (error) => {
      const _error = error as AppError<KategoriError>;
      setFlash("error", "Gagal", "Data gagal dihapus");
      throw _error;
    },
  });
}
