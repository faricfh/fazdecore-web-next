import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";

export default function CreatePaketButton() {
  return (
    <Button asChild>
      <Link href="/admin/paket/create">
        <Plus className="size-4" />
        Tambah Paket
      </Link>
    </Button>
  );
}
