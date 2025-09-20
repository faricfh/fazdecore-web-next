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
import type { Permintaan } from "@/types/permintaan";
import DeletePermintaanDialog from "./DeletePermintaanDialog";

type Props = {
  data: Permintaan;
};

export default function PermintaanRowActions({ data }: Props) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const editHref = data.id ? `/admin/permintaan/${data.id}/edit` : undefined;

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

      <DeletePermintaanDialog id={data.id ?? null} open={deleteOpen} onOpenChange={setDeleteOpen} />
    </>
  );
}
