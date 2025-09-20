"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, MoreHorizontal, Pencil, Trash } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import type { Produk } from "@/types/produk";
import DeleteProdukDialog from "./DeleteProdukDialog";

type Props = { produk: Produk };

export default function ProdukRowActions({ produk }: Props) {
  const [openDelete, setOpenDelete] = useState(false);
  const editHref = produk.id ? `/admin/produk/${produk.id}/edit` : undefined;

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
          {editHref ? (
            <DropdownMenuItem asChild>
              <Link href={editHref} className="flex items-center gap-2">
                <Pencil className="size-4" />
                Ubah
              </Link>
            </DropdownMenuItem>
          ) : null}
          {produk.slug ? (
            <DropdownMenuItem asChild>
              <Link href={`/dekorasi/${produk.slug}`} target="_blank" className="flex items-center gap-2">
                <Eye className="size-4" />
                Lihat
              </Link>
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setOpenDelete(true)}>
            <Trash className="size-4" />
            Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteProdukDialog id={produk.id} open={openDelete} onOpenChange={setOpenDelete} />
    </>
  );
}