import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import PembayaranService from "@features/admin/pembayaran/api/pembayaran.service";

type Props = { id: number | null; open: boolean; onOpenChange: (o: boolean) => void };

export default function DeletePembayaranDialog({ id, open, onOpenChange }: Props) {
  const router = useRouter();
  const onDelete = async () => {
    if (!id) return;
    try {
      await PembayaranService.delete(id);
      onOpenChange(false);
      router.refresh();
    } catch {}
  };
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="sm">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Hapus Pembayaran</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <p>Apakah Anda yakin ingin menghapus data pembayaran ini?</p>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Batal</Button>
            <Button type="button" variant="destructive" onClick={onDelete}>Hapus</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

