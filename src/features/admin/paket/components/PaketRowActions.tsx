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
import { Eye, MoreHorizontal, Pencil, Trash } from "lucide-react";
import Link from "next/link";
import type { Paket } from "@features/admin/paket/types";
import DeletePaketDialog from "./DeletePaketDialog";

type Props = { paket: Paket };

export default function PaketRowActions({ paket }: Props) {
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
          <DropdownMenuItem asChild>
            <Link href={`/admin/paket/${paket.id}/read`} className="flex items-center gap-2">
              <Eye className="size-4" />
              Detail
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/admin/paket/${paket.id}/edit`} className="flex items-center gap-2">
              <Pencil className="size-4" />
              Ubah
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setOpenDelete(true)}>
            <Trash className="size-4" />
            Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeletePaketDialog id={paket.id} open={openDelete} onOpenChange={setOpenDelete} />
    </>
  );
}
