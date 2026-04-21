import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import FaqDialogForm from "./FaqDialogForm";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultUrutan?: number;
};

export default function CreateFaqDialog({ open, onOpenChange, defaultUrutan }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Tambah FAQ</DialogTitle>
        </DialogHeader>
        <FaqDialogForm defaultUrutan={defaultUrutan} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
