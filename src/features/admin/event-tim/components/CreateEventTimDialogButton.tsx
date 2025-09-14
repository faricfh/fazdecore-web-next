"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreateEventTimDialog from "./CreateEventTimDialog";

export default function CreateEventTimDialogButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Tambah Event Tim</Button>
      <CreateEventTimDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

