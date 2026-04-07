import { Card, CardContent } from "@/components/ui/Card";
import PaketForm from "@features/admin/paket/components/PaketForm";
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
    </div>
  );
}
