"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreatePenawaranDialog from "./CreatePenawaranDialog";

export default function CreatePenawaranDialogButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" /> Tambah Penawaran
      </Button>
      <CreatePenawaranDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

