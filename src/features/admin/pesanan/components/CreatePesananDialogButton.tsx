"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/Button";

export default function CreatePesananDialogButton() {
  return (
    <Button asChild>
      <Link href="/admin/pesanan/create" className="flex items-center gap-2">
        <Plus className="size-4" />
        <span>Tambah Pesanan</span>
      </Link>
    </Button>
  );
}