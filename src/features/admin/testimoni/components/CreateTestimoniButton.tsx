import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";

export default function CreateTestimoniButton() {
  return (
    <Button asChild>
      <Link href="/admin/testimoni/create">
        <Plus className="size-4" />
        Tambah Testimoni
      </Link>
    </Button>
  );
}
