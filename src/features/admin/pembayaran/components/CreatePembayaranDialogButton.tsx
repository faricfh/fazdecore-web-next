"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreatePembayaranDialog from "./CreatePembayaranDialog";

export default function CreatePembayaranDialogButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Tambah Pembayaran</Button>
      <CreatePembayaranDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

