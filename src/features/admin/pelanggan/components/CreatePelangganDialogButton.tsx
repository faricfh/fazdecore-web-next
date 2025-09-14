"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreatePelangganDialog from "./CreatePelangganDialog";

export default function CreatePelangganDialogButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" /> Tambah Pelanggan
      </Button>
      <CreatePelangganDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

