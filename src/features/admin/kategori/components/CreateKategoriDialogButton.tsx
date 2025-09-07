"use client";

import { Button } from "@/components/ui/Button";
import CreateKategoriDialog from "./CreateKategoriDialog";
import { useState } from "react";
import { Plus } from "lucide-react";

export default function CreateKategoriDialogButton() {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <>
      <Button onClick={() => setOpenCreate(true)}>
        Tambah
        <Plus />
      </Button>
      <CreateKategoriDialog open={openCreate} onOpenChange={setOpenCreate} />
    </>
  );
}

