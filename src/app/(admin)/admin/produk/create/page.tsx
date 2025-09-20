import { Card, CardContent } from "@/components/ui/Card";
import ProdukForm from "@/features/admin/produk/components/ProdukForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Produk",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tambah Produk</h2>
        <p className="text-muted-foreground">Isi detail produk untuk menambahkannya ke katalog.</p>
      </div>
      <Card className="w-full">
        <CardContent className="p-6">
          <ProdukForm />
        </CardContent>
      </Card>
    </div>
  );
}