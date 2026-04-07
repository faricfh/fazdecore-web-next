import PaketService from "@features/admin/paket/api/paket.service";
import PaketReadCard from "@features/admin/paket/components/PaketReadCard";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Paket Dekorasi",
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const paketId = Number(id);

  if (!paketId || Number.isNaN(paketId)) notFound();

  const paket = await PaketService.getDetailPaket(paketId);

  if (!paket) notFound();

  return (
    <div className="flex flex-col p-4 gap-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{paket.nama ?? "Detail Paket"}</h2>
        <div className="text-muted-foreground mt-1 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs">
            Item: {paket.items?.length ?? 0}
          </span>
        </div>
      </div>
      <PaketReadCard paket={paket} />
    </div>
  );
}
