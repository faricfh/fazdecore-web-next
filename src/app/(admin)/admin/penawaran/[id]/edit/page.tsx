import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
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
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Ubah Penawaran</CardTitle>
          <CardDescription>Perbarui isi penawaran sebelum dikirim ke pelanggan.</CardDescription>
        </CardHeader>
        <CardContent>
          <PenawaranForm data={data} />
        </CardContent>
      </Card>
    </div>
  );
}