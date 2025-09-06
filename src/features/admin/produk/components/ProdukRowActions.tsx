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
import { MoreHorizontal, Pencil, Eye, Trash } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Produk } from "@/types/produk";
import EditProdukDialog from "./EditProdukDialog";
import DeleteProdukDialog from "./DeleteProdukDialog";

type Props = { produk: Produk };

export default function ProdukRowActions({ produk }: Props) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const router = useRouter();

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

      <EditProdukDialog produk={produk} open={openEdit} onOpenChange={setOpenEdit} />

      <DeleteProdukDialog id={produk.id} open={openDelete} onOpenChange={setOpenDelete} onDeleted={() => router.refresh()} />
    </>
  );
}
