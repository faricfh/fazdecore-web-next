import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { useEffect, useState } from "react";
import EventAcaraDialogForm from "./EventAcaraDialogForm";
import EventAcaraService from "@features/admin/event-acara/api/eventAcara.service";
import { EventAcara } from "@/types/eventAcara";

type Props = { id: number | null; open: boolean; onOpenChange: (o: boolean) => void };

export default function EditEventAcaraDialog({ id, open, onOpenChange }: Props) {
  const [data, setData] = useState<EventAcara | null>(null);
  useEffect(() => {
    const fetchData = async () => { if (id) setData(await EventAcaraService.getDetail(id)); };
    if (open) fetchData();
  }, [id, open]);
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Event Acara</DialogTitle>
        </DialogHeader>
        <EventAcaraDialogForm data={data ?? undefined} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

