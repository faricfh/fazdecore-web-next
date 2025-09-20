import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import PermintaanForm from "@/features/admin/permintaan/components/PermintaanForm";
import PermintaanService from "@/features/admin/permintaan/api/permintaan.service";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Ubah Permintaan",
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const permintaanId = Number(id);

  if (!permintaanId) {
    notFound();
  }

  const data = await PermintaanService.getDetail(permintaanId);

  if (!data) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6 p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Ubah Permintaan</CardTitle>
          <CardDescription>Perbarui detail permintaan sesuai perkembangan terbaru.</CardDescription>
        </CardHeader>
        <CardContent>
          <PermintaanForm data={data} />
        </CardContent>
      </Card>
    </div>
  );
}