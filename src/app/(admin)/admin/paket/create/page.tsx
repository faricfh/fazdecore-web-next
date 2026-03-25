import { Card, CardContent } from "@/components/ui/Card";
import PaketForm from "@features/admin/paket/components/PaketForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Paket Dekorasi",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tambah Paket</h2>
        <p className="text-muted-foreground">Isi detail paket dekorasi untuk menambahkannya ke katalog.</p>
      </div>
      <Card className="w-full">
        <CardContent>
          <PaketForm />
        </CardContent>
      </Card>
    </div>
  );
}
