import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import ProdukForm from "@/features/admin/produk/components/ProdukForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Produk",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Tambah Produk</CardTitle>
          <CardDescription>Isi detail produk untuk menambahkannya ke katalog.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProdukForm />
        </CardContent>
      </Card>
    </div>
  );
}