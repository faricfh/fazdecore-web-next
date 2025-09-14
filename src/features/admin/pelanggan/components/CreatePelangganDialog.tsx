"use client";

import { useState } from "react";
import { AppDialog } from "@/components/ui/AppDialog";
import PelangganDialogForm from "./PelangganDialogForm";

type Props = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export default function CreatePelangganDialog({ open, onOpenChange }: Props) {
  const [_open, _setOpen] = useState(open ?? false);
  const isControlled = open !== undefined && onOpenChange !== undefined;
  const opened = isControlled ? open! : _open;
  const setOpened = isControlled ? onOpenChange! : _setOpen;

  return (
    <AppDialog
      open={opened}
      onOpenChange={setOpened}
      title="Tambah Pelanggan"
      description="Lengkapi formulir untuk menambahkan pelanggan."
      contentClassName="sm:max-w-[600px]"
    >
      <PelangganDialogForm onClosed={() => setOpened(false)} />
    </AppDialog>
  );
}

