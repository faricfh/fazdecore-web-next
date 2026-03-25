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
import useDeletePaket from "@features/admin/paket/hooks/useDeletePaket";
import { useRouter } from "next/navigation";

type Props = {
  id?: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function DeletePaketDialog({ id, open, onOpenChange }: Props) {
  const router = useRouter();
  const { mutate, isPending } = useDeletePaket(() => {
    onOpenChange(false);
    router.refresh();
  });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Paket?</AlertDialogTitle>
          <AlertDialogDescription>
            Tindakan ini tidak dapat dibatalkan. Data paket dan semua item-nya akan dihapus secara permanen.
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
