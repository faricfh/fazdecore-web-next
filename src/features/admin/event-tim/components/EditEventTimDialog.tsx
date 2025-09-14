import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { useEffect, useState } from "react";
import EventTimDialogForm from "./EventTimDialogForm";
import EventTimService from "@features/admin/event-tim/api/eventTim.service";
import { EventTim } from "@/types/eventTim";

type Props = { id: number | null; open: boolean; onOpenChange: (o: boolean) => void };

export default function EditEventTimDialog({ id, open, onOpenChange }: Props) {
  const [data, setData] = useState<EventTim | null>(null);
  useEffect(() => {
    const fetchData = async () => { if (id) setData(await EventTimService.getDetail(id)); };
    if (open) fetchData();
  }, [id, open]);
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Event Tim</DialogTitle>
        </DialogHeader>
        <EventTimDialogForm data={data ?? undefined} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

