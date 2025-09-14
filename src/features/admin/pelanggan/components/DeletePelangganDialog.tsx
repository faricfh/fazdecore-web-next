"use client";

import { useState } from "react";
import { AppDialog } from "@/components/ui/AppDialog";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import useDeletePelanggan from "@features/admin/pelanggan/hooks/useDeletePelanggan";

type Props = {
  id: number | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export default function DeletePelangganDialog({ id, open, onOpenChange }: Props) {
  const [_open, _setOpen] = useState(open ?? false);
  const isControlled = open !== undefined && onOpenChange !== undefined;
  const opened = isControlled ? open! : _open;
  const setOpened = isControlled ? onOpenChange! : _setOpen;
  const router = useRouter();

  const { mutateAsync, isPending } = useDeletePelanggan(() => {
    setOpened(false);
    router.refresh();
  });

  const onDelete = async () => {
    if (!id) return;
    try {
      await mutateAsync(id);
    } catch {}
  };

  return (
    <AppDialog
      open={opened}
      onOpenChange={setOpened}
      title="Hapus Pelanggan"
      description="Tindakan ini tidak dapat dibatalkan."
      contentClassName="sm:max-w-[480px]"
    >
      <div className="space-y-6">
        <p>Apakah Anda yakin ingin menghapus data pelanggan ini?</p>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => setOpened(false)} disabled={isPending}>
            Batal
          </Button>
          <Button type="button" variant="destructive" onClick={onDelete} disabled={isPending}>
            {isPending ? "Menghapus..." : "Hapus"}
          </Button>
        </div>
      </div>
    </AppDialog>
  );
}

