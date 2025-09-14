import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { useEffect, useState } from "react";
import KomentarDialogForm from "./KomentarDialogForm";
import KomentarService from "@features/admin/komentar/api/komentar.service";
import { Komentar } from "@/types/komentar";

type Props = { id: number | null; open: boolean; onOpenChange: (o: boolean) => void };

export default function EditKomentarDialog({ id, open, onOpenChange }: Props) {
  const [data, setData] = useState<Komentar | null>(null);
  useEffect(() => {
    const fetchData = async () => { if (id) setData(await KomentarService.getDetail(id)); };
    if (open) fetchData();
  }, [id, open]);
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Komentar</DialogTitle>
        </DialogHeader>
        <KomentarDialogForm data={data ?? undefined} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

