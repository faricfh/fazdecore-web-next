import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import EventAcaraDialogForm from "./EventAcaraDialogForm";
import { EventAcara } from "@/types/eventAcara";

type Props = { data: EventAcara; open: boolean; onOpenChange: (o: boolean) => void };

export default function EditEventAcaraDialog({ data, open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Event Acara</DialogTitle>
        </DialogHeader>
        <EventAcaraDialogForm data={data} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
