import { Card, CardContent } from "@/components/ui/Card";
import PesananForm from "@/features/admin/pesanan/components/PesananForm";
import PesananService from "@/features/admin/pesanan/api/pesanan.service";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Ubah Pesanan",
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const pesananId = Number(id);

  if (!pesananId) {
    notFound();
  }

  const data = await PesananService.getDetail(pesananId);

  if (!data) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Ubah Pesanan</h2>
        <p className="text-muted-foreground">Perbarui detail pesanan sebelum diproses.</p>
      </div>
      <Card className="w-full">
        <CardContent className="p-6">
          <PesananForm data={data} />
        </CardContent>
      </Card>
    </div>
  );
}