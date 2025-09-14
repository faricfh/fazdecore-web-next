import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import KomentarDialogForm from "./KomentarDialogForm";
import { Komentar } from "@/types/komentar";

type Props = { data: Komentar; open: boolean; onOpenChange: (o: boolean) => void };

export default function EditKomentarDialog({ data, open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Komentar</DialogTitle>
        </DialogHeader>
        <KomentarDialogForm data={data} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
