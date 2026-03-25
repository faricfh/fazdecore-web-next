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
import useDeletePaketItem from "@features/admin/paket/hooks/useDeletePaketItem";
import { useRouter } from "next/navigation";

type Props = {
  id?: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function DeletePaketItemDialog({ id, open, onOpenChange }: Props) {
  const router = useRouter();
  const { mutate, isPending } = useDeletePaketItem(() => {
    onOpenChange(false);
    router.refresh();
  });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Item?</AlertDialogTitle>
          <AlertDialogDescription>
            Item ini akan dihapus dari paket secara permanen.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction onClick={() => id && mutate(id)} disabled={isPending}>
            {isPending ? "Menghapus..." : "Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
