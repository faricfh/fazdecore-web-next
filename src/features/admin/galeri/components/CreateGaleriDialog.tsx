import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import GaleriDialogForm from "./GaleriDialogForm";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function CreateGaleriDialog({ open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Tambah Gambar</DialogTitle>
        </DialogHeader>
        <GaleriDialogForm onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

