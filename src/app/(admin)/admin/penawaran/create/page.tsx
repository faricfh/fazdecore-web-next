import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import PenawaranForm from "@/features/admin/penawaran/components/PenawaranForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Penawaran",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Tambah Penawaran</CardTitle>
          <CardDescription>Susun penawaran baru untuk prospek atau pelanggan.</CardDescription>
        </CardHeader>
        <CardContent>
          <PenawaranForm />
        </CardContent>
      </Card>
    </div>
  );
}