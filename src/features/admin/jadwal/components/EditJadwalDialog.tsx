import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import JadwalDialogForm from "./JadwalDialogForm";
import type { Jadwal } from "@features/admin/jadwal/types";

type Props = {
  jadwal: Jadwal;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditJadwalDialog({ jadwal, open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Jadwal</DialogTitle>
        </DialogHeader>
        <JadwalDialogForm jadwal={jadwal} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
