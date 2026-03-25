import { Card, CardContent } from "@/components/ui/Card";
import TestimoniForm from "@features/admin/testimoni/components/TestimoniForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Testimoni",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tambah Testimoni</h2>
        <p className="text-muted-foreground">Isi data testimoni klien.</p>
      </div>
      <Card className="w-full">
        <CardContent>
          <TestimoniForm />
        </CardContent>
      </Card>
    </div>
  );
}
