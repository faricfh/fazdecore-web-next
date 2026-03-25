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
import Link from "next/link";
import type { Testimoni } from "@features/admin/testimoni/types";
import DeleteTestimoniDialog from "./DeleteTestimoniDialog";

type Props = { testimoni: Testimoni };

export default function TestimoniRowActions({ testimoni }: Props) {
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
            <Link href={`/admin/testimoni/${testimoni.id}/edit`} className="flex items-center gap-2">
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

      <DeleteTestimoniDialog id={testimoni.id} open={openDelete} onOpenChange={setOpenDelete} />
    </>
  );
}
