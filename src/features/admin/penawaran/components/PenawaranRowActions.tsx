"use client";

import { useState } from "react";
import Link from "next/link";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import type { Penawaran } from "@/types/penawaran";
import DeletePenawaranDialog from "./DeletePenawaranDialog";

type Props = {
  data: Penawaran;
};

export default function PenawaranRowActions({ data }: Props) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const editHref = data.id ? `/admin/penawaran/${data.id}/edit` : undefined;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {editHref ? (
            <DropdownMenuItem asChild>
              <Link href={editHref} className="flex items-center gap-2">
                <Pencil className="h-4 w-4" />
                Ubah
              </Link>
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeletePenawaranDialog id={data.id ?? null} open={deleteOpen} onOpenChange={setDeleteOpen} />
    </>
  );
}
