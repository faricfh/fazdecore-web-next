import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import EventAcaraDialogForm from "./EventAcaraDialogForm";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

export default function CreateEventAcaraDialog({ open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Tambah Event Acara</DialogTitle>
        </DialogHeader>
        <EventAcaraDialogForm onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

