import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import FaqDialogForm from "./FaqDialogForm";
import type { Faq } from "@features/admin/faq/types";

type Props = {
  faq: Faq;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditFaqDialog({ faq, open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah FAQ</DialogTitle>
        </DialogHeader>
        <FaqDialogForm faq={faq} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
