import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { useEffect, useState } from "react";
import PenawaranDialogForm from "./PenawaranDialogForm";
import PenawaranService from "@features/admin/penawaran/api/penawaran.service";
import { Penawaran } from "@/types/penawaran";

type Props = {
  id: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditPenawaranDialog({ id, open, onOpenChange }: Props) {
  const [data, setData] = useState<Penawaran | null>(null);

  useEffect(() => {
    const fetch = async () => {
      if (id) {
        const d = await PenawaranService.getDetail(id);
        setData(d);
      }
    };
    if (open) fetch();
  }, [id, open]);

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="xl">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Penawaran</DialogTitle>
        </DialogHeader>
        <PenawaranDialogForm data={data ?? undefined} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

