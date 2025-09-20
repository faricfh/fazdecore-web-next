import { Card, CardContent } from "@/components/ui/Card";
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
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Ubah Produk</h2>
        <p className="text-muted-foreground">Perbarui informasi produk sesuai kebutuhan.</p>
      </div>
      <Card className="w-full">
        <CardContent className="p-6">
          <ProdukForm produk={produk} />
        </CardContent>
      </Card>
    </div>
  );
}