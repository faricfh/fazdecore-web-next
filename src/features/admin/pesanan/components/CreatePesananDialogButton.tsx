"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreatePesananDialog from "./CreatePesananDialog";

export default function CreatePesananDialogButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" /> Tambah Pesanan
      </Button>
      <CreatePesananDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

