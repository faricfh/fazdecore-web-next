import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { useEffect, useState } from "react";
import PembayaranDialogForm from "./PembayaranDialogForm";
import PembayaranService from "@features/admin/pembayaran/api/pembayaran.service";
import { Pembayaran } from "@/types/pembayaran";

type Props = { id: number | null; open: boolean; onOpenChange: (o: boolean) => void };

export default function EditPembayaranDialog({ id, open, onOpenChange }: Props) {
  const [data, setData] = useState<Pembayaran | null>(null);
  useEffect(() => {
    const fetchData = async () => { if (id) setData(await PembayaranService.getDetail(id)); };
    if (open) fetchData();
  }, [id, open]);
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Pembayaran</DialogTitle>
        </DialogHeader>
        <PembayaranDialogForm data={data ?? undefined} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

