import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import PaketItemDialogForm from "./PaketItemDialogForm";

type Props = {
  paketId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function CreatePaketItemDialog({ paketId, open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Tambah Item Paket</DialogTitle>
        </DialogHeader>
        <PaketItemDialogForm paketId={paketId} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
