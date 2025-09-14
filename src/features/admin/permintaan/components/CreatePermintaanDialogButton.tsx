"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreatePermintaanDialog from "./CreatePermintaanDialog";

export default function CreatePermintaanDialogButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" /> Tambah Permintaan
      </Button>
      <CreatePermintaanDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

