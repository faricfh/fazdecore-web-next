"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/Button";

export default function CreatePermintaanDialogButton() {
  return (
    <Button asChild>
      <Link href="/admin/permintaan/create" className="flex items-center gap-2">
        <Plus className="size-4" />
        <span>Tambah Permintaan</span>
      </Link>
    </Button>
  );
}