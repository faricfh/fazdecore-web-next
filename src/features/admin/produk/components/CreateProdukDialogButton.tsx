"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/Button";

export default function CreateProdukDialogButton() {
  return (
    <Button asChild>
      <Link href="/admin/produk/create" className="flex items-center gap-2">
        <span>Tambah</span>
        <Plus className="size-4" />
      </Link>
    </Button>
  );
}