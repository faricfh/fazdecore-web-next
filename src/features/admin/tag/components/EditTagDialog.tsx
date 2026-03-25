import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import TagDialogForm from "./TagDialogForm";
import type { Tag } from "@features/admin/tag/types";

type Props = {
  tag: Tag;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditTagDialog({ tag, open, onOpenChange }: Props) {
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Ubah Tag</DialogTitle>
        </DialogHeader>
        <TagDialogForm tag={tag} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
