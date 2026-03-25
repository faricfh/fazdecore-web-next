import { Card, CardContent } from "@/components/ui/Card";
import TestimoniForm from "@features/admin/testimoni/components/TestimoniForm";
import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ubah Testimoni",
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const testimoni = await TestimoniService.getDetailTestimoni(Number(id));

  if (!testimoni) notFound();

  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Ubah Testimoni</h2>
        <p className="text-muted-foreground">Perbarui data testimoni klien.</p>
      </div>
      <Card className="w-full">
        <CardContent>
          <TestimoniForm testimoni={testimoni} />
        </CardContent>
      </Card>
    </div>
  );
}
