"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreateEventAcaraDialog from "./CreateEventAcaraDialog";

export default function CreateEventAcaraDialogButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Tambah Event Acara</Button>
      <CreateEventAcaraDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

