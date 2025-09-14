"use client";

import { useEffect, useState } from "react";
import { AppDialog } from "@/components/ui/AppDialog";
import PelangganDialogForm from "./PelangganDialogForm";
import PelangganService from "@features/admin/pelanggan/api/pelanggan.service";
import { Pelanggan } from "@/types/pelanggan";

type Props = {
  id: number | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export default function EditPelangganDialog({ id, open, onOpenChange }: Props) {
  const [_open, _setOpen] = useState(open ?? false);
  const [data, setData] = useState<Pelanggan | null>(null);
  const isControlled = open !== undefined && onOpenChange !== undefined;
  const opened = isControlled ? open! : _open;
  const setOpened = isControlled ? onOpenChange! : _setOpen;

  useEffect(() => {
    const fetch = async () => {
      if (id) {
        const d = await PelangganService.getDetail(id);
        setData(d);
      }
    };
    if (opened) fetch();
  }, [id, opened]);

  return (
    <AppDialog
      open={opened}
      onOpenChange={setOpened}
      title="Ubah Pelanggan"
      description="Perbarui data pelanggan."
      contentClassName="sm:max-w-[600px]"
    >
      <PelangganDialogForm pelanggan={data ?? undefined} onClosed={() => setOpened(false)} />
    </AppDialog>
  );
}

