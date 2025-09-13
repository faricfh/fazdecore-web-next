import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import UserSetPasswordDialogForm from "./UserSetPasswordDialogForm";
import type { User } from "@/types/user";

type Props = {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function SetPasswordUserDialog({ user, open, onOpenChange }: Props) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
          <DialogTitle>Atur Ulang Password</DialogTitle>
        </DialogHeader>
        <UserSetPasswordDialogForm user={user} onClosed={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

