import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import ProdukForm from "@/features/admin/produk/components/ProdukForm";
import ProdukService from "@/features/admin/produk/api/produk.service";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Ubah Produk",
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const produkId = Number(id);

  if (!produkId) {
    notFound();
  }

  const produk = await ProdukService.getDetailProduk(produkId);

  if (!produk) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6 p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Ubah Produk</CardTitle>
          <CardDescription>Perbarui informasi produk sesuai kebutuhan.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProdukForm produk={produk} />
        </CardContent>
      </Card>
    </div>
  );
}