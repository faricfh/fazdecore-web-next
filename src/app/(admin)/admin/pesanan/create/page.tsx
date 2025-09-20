import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import PesananForm from "@/features/admin/pesanan/components/PesananForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Pesanan",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Tambah Pesanan</CardTitle>
          <CardDescription>Konversi penawaran menjadi pesanan baru.</CardDescription>
        </CardHeader>
        <CardContent>
          <PesananForm />
        </CardContent>
      </Card>
    </div>
  );
}