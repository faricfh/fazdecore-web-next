import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import PermintaanForm from "@/features/admin/permintaan/components/PermintaanForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Permintaan",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Tambah Permintaan</CardTitle>
          <CardDescription>Catat permintaan baru dari prospek atau pelanggan.</CardDescription>
        </CardHeader>
        <CardContent>
          <PermintaanForm />
        </CardContent>
      </Card>
    </div>
  );
}