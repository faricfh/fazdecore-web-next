"use client";

import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import CreateGaleriDialog from "./CreateGaleriDialog";

export default function CreateGaleriDialogButton() {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <>
      <Button onClick={() => setOpenCreate(true)}>
        Tambah
        <Plus />
      </Button>
      <CreateGaleriDialog open={openCreate} onOpenChange={setOpenCreate} />
    </>
  );
}

