"use client";

import { Button } from "@/components/ui/Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/DropdownMenu";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import EditEventAcaraDialog from "./EditEventAcaraDialog";
import DeleteEventAcaraDialog from "./DeleteEventAcaraDialog";
import { EventAcara } from "@/types/eventAcara";

type Props = { data: EventAcara };

export default function EventAcaraRowActions({ data }: Props) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            <Pencil className="mr-2 h-4 w-4" /> Ubah
          </DropdownMenuItem>
          <DropdownMenuItem className="text-red-600" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="mr-2 h-4 w-4" /> Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditEventAcaraDialog id={data.id ?? null} open={editOpen} onOpenChange={setEditOpen} />
      <DeleteEventAcaraDialog id={data.id ?? null} open={deleteOpen} onOpenChange={setDeleteOpen} />
    </>
  );
}

