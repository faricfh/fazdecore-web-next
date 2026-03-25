import { Card, CardContent } from "@/components/ui/Card";
import { Separator } from "@/components/ui/Separator";
import PaketForm from "@features/admin/paket/components/PaketForm";
import PaketItemList from "@features/admin/paket/components/PaketItemList";
import PaketService from "@features/admin/paket/api/paket.service";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ubah Paket Dekorasi",
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const paket = await PaketService.getDetailPaket(Number(id));

  if (!paket) notFound();

  const items = paket.items ?? [];

  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Ubah Paket</h2>
        <p className="text-muted-foreground">Perbarui detail paket dekorasi.</p>
      </div>
      <Card className="w-full">
        <CardContent>
          <PaketForm paket={paket} />
        </CardContent>
      </Card>

      <Separator />

      <Card className="w-full">
        <CardContent className="pt-6">
          <PaketItemList paketId={Number(id)} items={items} />
        </CardContent>
      </Card>
    </div>
  );
}
