"use client";

import { Button } from "@/components/ui/Button";
import CreateProdukDialog from "./CreateProdukDialog";
import { useState } from "react";
import { Plus } from "lucide-react";

export default function CreateProdukDialogButton() {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <>
      <Button onClick={() => setOpenCreate(true)}>
        Tambah
        <Plus />
      </Button>
      <CreateProdukDialog open={openCreate} onOpenChange={setOpenCreate} />
    </>
  );
}