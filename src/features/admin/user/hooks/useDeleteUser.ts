import UserService from "@features/admin/user/api/user.service";
import { useFlashStore } from "@/stores/useFlashStore";
import { AppError } from "@/types/app";
import { useMutation } from "@tanstack/react-query";
import { User } from "@/types/user";
import { ValidationError } from "@/types/validation";

export default function useDeleteUser(onDeleted?: () => void) {
  const { setFlash } = useFlashStore();

  return useMutation({
    mutationFn: async (id: number) => {
      return await UserService.delete(id);
    },
    onSuccess: () => {
      setFlash("success", "Berhasil", "Data berhasil dihapus");
      if (onDeleted) onDeleted();
    },
    onError: (error) => {
      const _error = error as AppError<ValidationError<User>>;
      setFlash("error", "Gagal", "Data gagal dihapus");
      throw _error;
    },
  });
}
