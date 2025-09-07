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
import type { Kategori } from "@/types/kategori";
import EditKategoriDialog from "./EditKategoriDialog";
import DeleteKategoriDialog from "./DeleteKategoriDialog";

type Props = { kategori: Kategori };

export default function KategoriRowActions({ kategori }: Props) {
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
          {kategori.slug ? (
            <DropdownMenuItem asChild>
              <Link href={`/katalog/${kategori.slug}`} target="_blank" className="flex items-center gap-2">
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

      <EditKategoriDialog kategori={kategori} open={openEdit} onOpenChange={setOpenEdit} />

      <DeleteKategoriDialog id={kategori.id} open={openDelete} onOpenChange={setOpenDelete} />
    </>
  );
}

