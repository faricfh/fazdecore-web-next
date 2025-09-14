import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { useEffect, useState } from "react";
import PesananDialogForm from "./PesananDialogForm";
import PesananService from "@features/admin/pesanan/api/pesanan.service";
import { Pesanan } from "@/types/pesanan";

type Props = {
  id: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditPesananDialog({ id, open, onOpenChange }: Props) {
  const [data, setData] = useState<Pesanan | null>(null);

  useEffect(() => {
    const fetch = async () => {
      if (id) {
        const d = await PesananService.getDetail(id);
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
          <DialogTitle>Ubah Pesanan</DialogTitle>
        </DialogHeader>
        <PesananDialogForm data={data ?? undefined} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

