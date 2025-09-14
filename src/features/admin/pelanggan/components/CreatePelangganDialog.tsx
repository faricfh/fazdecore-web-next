"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import PelangganDialogForm from "./PelangganDialogForm";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function CreatePelangganDialog({ open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Tambah Pelanggan</DialogTitle>
        </DialogHeader>
        <PelangganDialogForm onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
