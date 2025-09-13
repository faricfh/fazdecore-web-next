"use client";

import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { Plus } from "lucide-react";
import CreateUserDialog from "./CreateUserDialog";

export default function CreateUserDialogButton() {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <>
      <Button onClick={() => setOpenCreate(true)}>
        Tambah
        <Plus />
      </Button>
      <CreateUserDialog open={openCreate} onOpenChange={setOpenCreate} />
    </>
  );
}

