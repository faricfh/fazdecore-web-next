"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreateKomentarDialog from "./CreateKomentarDialog";

export default function CreateKomentarDialogButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Tambah Komentar</Button>
      <CreateKomentarDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

