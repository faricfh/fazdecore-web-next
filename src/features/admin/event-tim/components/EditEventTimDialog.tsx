import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import EventTimDialogForm from "./EventTimDialogForm";
import { EventTim } from "@/types/eventTim";

type Props = { data: EventTim; open: boolean; onOpenChange: (o: boolean) => void };

export default function EditEventTimDialog({ data, open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Event Tim</DialogTitle>
        </DialogHeader>
        <EventTimDialogForm data={data} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
