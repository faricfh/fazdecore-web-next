import { Card, CardContent } from "@/components/ui/Card";
import PermintaanForm from "@/features/admin/permintaan/components/PermintaanForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Permintaan",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tambah Permintaan</h2>
        <p className="text-muted-foreground">Catat permintaan baru dari prospek atau pelanggan.</p>
      </div>
      <Card className="w-full">
        <CardContent className="p-6">
          <PermintaanForm />
        </CardContent>
      </Card>
    </div>
  );
}