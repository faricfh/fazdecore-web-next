import { Card, CardContent } from "@/components/ui/Card";
import PaketForm from "@features/admin/paket/components/PaketForm";
import PaketService from "@features/admin/paket/api/paket.service";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tambah Paket Dekorasi",
};

export default async function Page() {
  const lastUrutan = await PaketService.getLastUrutan();

  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tambah Paket</h2>
        <p className="text-muted-foreground">Isi detail paket dekorasi untuk menambahkannya ke katalog.</p>
      </div>
      <Card className="w-full">
        <CardContent>
          <PaketForm defaultUrutan={lastUrutan + 1} />
        </CardContent>
      </Card>
    </div>
  );
}
