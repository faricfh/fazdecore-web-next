"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import CreateTagDialog from "./CreateTagDialog";

export default function CreateTagDialogButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="size-4" />
        Tambah Tag
      </Button>
      <CreateTagDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
