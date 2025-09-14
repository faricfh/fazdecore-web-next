"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import useDeletePelanggan from "@features/admin/pelanggan/hooks/useDeletePelanggan";

type Props = {
  id: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function DeletePelangganDialog({ id, open, onOpenChange }: Props) {
  const router = useRouter();

  const { mutateAsync, isPending } = useDeletePelanggan(() => {
    onOpenChange(false);
    router.refresh();
  });

  const onDelete = async () => {
    if (!id) return;
    try {
      await mutateAsync(id);
    } catch {}
  };

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="sm">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Hapus Pelanggan</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <p>Apakah Anda yakin ingin menghapus data pelanggan ini?</p>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>
              Batal
            </Button>
            <Button type="button" variant="destructive" onClick={onDelete} disabled={isPending}>
              {isPending ? "Menghapus..." : "Hapus"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
