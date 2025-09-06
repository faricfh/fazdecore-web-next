"use client";

import { Button } from "@/components/ui/Button";
import useDeleteProduk from "@/features/admin/produk/hooks/useDeleteProduk";
import { useRouter } from "next/navigation";

type Props = { id: number };

export default function DeleteProdukButton({ id }: Props) {
  const router = useRouter();
  const { mutate, isPending } = useDeleteProduk(() => {
    router.refresh();
  });

  const onDelete = () => {
    const confirmDelete = window.confirm("Apakah Anda yakin ingin menghapus data ini?");
    if (!confirmDelete) return;
    mutate(id);
  };

  return (
    <Button variant="destructive" size="icon" onClick={onDelete} disabled={isPending}>
      Hapus
    </Button>
  );
}

