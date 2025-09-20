import { Card, CardContent } from "@/components/ui/Card";
import PenawaranForm from "@/features/admin/penawaran/components/PenawaranForm";
import PenawaranService from "@/features/admin/penawaran/api/penawaran.service";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Ubah Penawaran",
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const penawaranId = Number(id);

  if (!penawaranId) {
    notFound();
  }

  const data = await PenawaranService.getDetail(penawaranId);

  if (!data) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Ubah Penawaran</h2>
        <p className="text-muted-foreground">Perbarui isi penawaran sebelum dikirim ke pelanggan.</p>
      </div>
      <Card className="w-full">
        <CardContent className="p-6">
          <PenawaranForm data={data} />
        </CardContent>
      </Card>
    </div>
  );
}