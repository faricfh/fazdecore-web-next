"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { MoreHorizontal, Pencil, Trash } from "lucide-react";
import type { Jadwal } from "@features/admin/jadwal/types";
import EditJadwalDialog from "./EditJadwalDialog";
import DeleteJadwalDialog from "./DeleteJadwalDialog";

type Props = { jadwal: Jadwal };

export default function JadwalRowActions({ jadwal }: Props) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="size-4" />
            <span className="sr-only">Buka menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onSelect={() => setOpenEdit(true)}>
            <Pencil className="size-4" />
            Ubah
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setOpenDelete(true)}>
            <Trash className="size-4" />
            Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditJadwalDialog jadwal={jadwal} open={openEdit} onOpenChange={setOpenEdit} />
      <DeleteJadwalDialog id={jadwal.id} open={openDelete} onOpenChange={setOpenDelete} />
    </>
  );
}
