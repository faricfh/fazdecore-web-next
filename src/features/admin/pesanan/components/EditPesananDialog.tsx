import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import PesananDialogForm from "./PesananDialogForm";
import { Pesanan } from "@/types/pesanan";

type Props = { data: Pesanan; open: boolean; onOpenChange: (open: boolean) => void };

export default function EditPesananDialog({ data, open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="xl">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Pesanan</DialogTitle>
        </DialogHeader>
        <PesananDialogForm data={data} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
