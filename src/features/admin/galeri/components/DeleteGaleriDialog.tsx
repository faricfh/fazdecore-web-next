"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/AlertDialog";
import useDeleteGaleri from "@/features/admin/galeri/hooks/useDeleteGaleri";
import { useRouter } from "next/navigation";

type Props = {
  id?: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted?: () => void;
};

export default function DeleteGaleriDialog({ id, open, onOpenChange, onDeleted }: Props) {
  const router = useRouter();
  const { mutate, isPending } = useDeleteGaleri(() => {
    onOpenChange(false);
    onDeleted?.();
    router.refresh();
  });

  const handleDelete = () => {
    if (id) {
      mutate(id);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Gambar Galeri?</AlertDialogTitle>
          <AlertDialogDescription>
            Tindakan ini tidak dapat dibatalkan. Gambar galeri akan dihapus secara permanen.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} disabled={isPending}>
            {isPending ? "Menghapus..." : "Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

