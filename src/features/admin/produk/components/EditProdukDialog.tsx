import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import type { Produk } from "@/types/produk";
import ProdukDialogForm from "./ProdukDialogForm";

type Props = {
  produk: Produk;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved?: () => void;
};

export default function EditProdukDialog({ produk, open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Produk</DialogTitle>
        </DialogHeader>
        <ProdukDialogForm produk={produk} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

