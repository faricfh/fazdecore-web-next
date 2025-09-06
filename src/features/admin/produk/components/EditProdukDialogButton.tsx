"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/Dialog";
import ProdukDialogForm from "./ProdukDialogForm";
import type { Produk } from "@/types/produk";

type Props = { produk: Produk };

export default function EditProdukDialogButton({ produk }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <span className="underline text-primary cursor-pointer">Ubah</span>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ubah Produk</DialogTitle>
        </DialogHeader>
        <ProdukDialogForm produk={produk} onClosed={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

