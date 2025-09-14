import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import PermintaanDialogForm from "./PermintaanDialogForm";
import { Permintaan } from "@/types/permintaan";

type Props = { data: Permintaan; open: boolean; onOpenChange: (open: boolean) => void };

export default function EditPermintaanDialog({ data, open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Permintaan</DialogTitle>
        </DialogHeader>
        <PermintaanDialogForm data={data} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
