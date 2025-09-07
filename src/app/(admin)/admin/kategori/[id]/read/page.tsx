import KategoriService from "@features/admin/kategori/api/kategori.service";
import KategoriReadCard from "@/features/admin/kategori/components/KategoriReadCard";
import { Metadata } from "next";
import { notFound } from "next/navigation";
// Breadcrumbs are rendered via @breadcrumbs slot; no inline breadcrumbs here.

export const metadata: Metadata = {
  title: "Detail Kategori",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const kategoriId = Number(id);

  if (!kategoriId || Number.isNaN(kategoriId)) {
    notFound();
  }

  const kategori = await KategoriService.getDetailKategori(kategoriId);

  if (!kategori) {
    notFound();
  }

  return (
    <div className="flex flex-col p-4 gap-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{kategori.nama ?? "Detail Kategori"}</h2>
        <div className="text-muted-foreground mt-1 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs">Produk: {kategori.jumlah_produk ?? 0}</span>
        </div>
      </div>
      <KategoriReadCard kategori={kategori} />
    </div>
  );
}
