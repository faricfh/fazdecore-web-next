import { Card, CardContent } from "@/components/ui/Card";
import PesananForm from "@/features/admin/pesanan/components/PesananForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Pesanan",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tambah Pesanan</h2>
        <p className="text-muted-foreground">Konversi penawaran menjadi pesanan baru.</p>
      </div>
      <Card className="w-full">
        <CardContent className="p-6">
          <PesananForm />
        </CardContent>
      </Card>
    </div>
  );
}