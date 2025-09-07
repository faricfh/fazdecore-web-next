import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import type { Kategori } from "@/types/kategori";
import KategoriDialogForm from "./KategoriDialogForm";

type Props = {
  kategori: Kategori;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved?: () => void;
};

export default function EditKategoriDialog({ kategori, open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Kategori</DialogTitle>
        </DialogHeader>
        <KategoriDialogForm kategori={kategori} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

