"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import CreateFaqDialog from "./CreateFaqDialog";

type Props = {
  defaultUrutan?: number;
};

export default function CreateFaqDialogButton({ defaultUrutan }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="size-4" />
        Tambah FAQ
      </Button>
      <CreateFaqDialog open={open} onOpenChange={setOpen} defaultUrutan={defaultUrutan} />
    </>
  );
}
