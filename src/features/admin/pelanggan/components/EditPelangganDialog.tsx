"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import PelangganDialogForm from "./PelangganDialogForm";
import PelangganService from "@features/admin/pelanggan/api/pelanggan.service";
import { Pelanggan } from "@/types/pelanggan";

type Props = {
  id: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditPelangganDialog({ id, open, onOpenChange }: Props) {
  const [data, setData] = useState<Pelanggan | null>(null);

  useEffect(() => {
    const fetch = async () => {
      if (id) {
        const d = await PelangganService.getDetail(id);
        setData(d);
      }
    };
    if (open) fetch();
  }, [id, open]);

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Pelanggan</DialogTitle>
        </DialogHeader>
        <PelangganDialogForm pelanggan={data ?? undefined} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
