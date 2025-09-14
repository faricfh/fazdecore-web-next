import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import PenawaranDialogForm from "./PenawaranDialogForm";
import { Penawaran } from "@/types/penawaran";

type Props = { data: Penawaran; open: boolean; onOpenChange: (open: boolean) => void };

export default function EditPenawaranDialog({ data, open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="xl">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Penawaran</DialogTitle>
        </DialogHeader>
        <PenawaranDialogForm data={data} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
