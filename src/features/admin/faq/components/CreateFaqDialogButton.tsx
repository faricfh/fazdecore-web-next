"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import CreateFaqDialog from "./CreateFaqDialog";
import FaqService from "@features/admin/faq/api/faq.service";

export default function CreateFaqDialogButton() {
  const [open, setOpen] = useState(false);
  const [defaultUrutan, setDefaultUrutan] = useState(0);

  const handleOpen = async () => {
    try {
      const lastUrutan = await FaqService.getLastUrutan();
      setDefaultUrutan(lastUrutan + 1);
    } catch {
      setDefaultUrutan(0);
    }
    setOpen(true);
  };

  return (
    <>
      <Button onClick={handleOpen}>
        <Plus className="size-4" />
        Tambah FAQ
      </Button>
      <CreateFaqDialog open={open} onOpenChange={setOpen} defaultUrutan={defaultUrutan} />
    </>
  );
}
