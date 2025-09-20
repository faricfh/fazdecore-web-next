import { Card, CardContent } from "@/components/ui/Card";
import PenawaranForm from "@/features/admin/penawaran/components/PenawaranForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Penawaran",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tambah Penawaran</h2>
        <p className="text-muted-foreground">Susun penawaran baru untuk prospek atau pelanggan.</p>
      </div>
      <Card className="w-full">
        <CardContent className="p-6">
          <PenawaranForm />
        </CardContent>
      </Card>
    </div>
  );
}