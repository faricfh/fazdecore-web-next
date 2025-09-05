import ComponentCard from "@/components/common/ComponentCard";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";
import ProdukTableList from "@/features/admin/produk/components/ProdukTableList";
import { Plus } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Daftar Produk",
};

export default function Page() {
  return (
    <>
    <div className="flex flex-col gap-4 p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Produk</h2>
          <p className="text-muted-foreground">Berikut daftar produk dekorasi yang sudah ditambahkan ke katalog.</p>
        </div>
        <div>
          <Button asChild>
            <Link href={ROUTES.ADMIN.PRODUK_CREATE}>
              Tambah
              <Plus/>
            </Link>
          </Button>
        </div>
      </div>
    </div>
      <FlashAlert />
      <div className="space-y-6">
        <ComponentCard title="Daftar Produk">
          <ProdukTableList />
        </ComponentCard>
      </div>
    </>
  );
}
