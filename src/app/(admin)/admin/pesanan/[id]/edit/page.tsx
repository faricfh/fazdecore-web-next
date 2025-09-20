import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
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
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Ubah Pesanan</CardTitle>
          <CardDescription>Perbarui detail pesanan sebelum diproses.</CardDescription>
        </CardHeader>
        <CardContent>
          <PesananForm data={data} />
        </CardContent>
      </Card>
    </div>
  );
}