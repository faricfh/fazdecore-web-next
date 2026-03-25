"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import CreateJadwalDialog from "./CreateJadwalDialog";

export default function CreateJadwalDialogButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="size-4" />
        Tambah Jadwal
      </Button>
      <CreateJadwalDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
