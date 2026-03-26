import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Jadwal } from "@features/admin/jadwal/types";
import { ROUTES } from "@/constants/routes";
import { Calendar } from "lucide-react";

const BULAN_INDO = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const STATUS_LABEL: Record<string, string> = {
  tersedia: "Tersedia",
  terpesan: "Terpesan",
  blokir: "Blokir",
};

const STATUS_CLASS: Record<string, string> = {
  tersedia: "bg-green-100 text-green-700",
  terpesan: "bg-blue-100 text-blue-700",
  blokir: "bg-red-100 text-red-700",
};

function formatTanggal(tanggal: string) {
  const d = new Date(tanggal + "T00:00:00");
  return d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
}

interface Props {
  jadwal: Jadwal[];
  bulan: number;
  tahun: number;
}

export default function JadwalDashboard({ jadwal, bulan, tahun }: Props) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Jadwal {BULAN_INDO[bulan - 1]} {tahun}
            </CardTitle>
            <CardDescription>Daftar jadwal acara bulan ini</CardDescription>
          </div>
          <Link href={ROUTES.ADMIN.JADWAL} className="text-sm text-primary hover:underline">
            Lihat semua
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {jadwal.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">Belum ada jadwal bulan ini.</p>
        ) : (
          <div className="space-y-2">
            {jadwal.slice(0, 10).map((j) => (
              <div key={j.id} className="flex items-center justify-between py-1.5 border-b last:border-0">
                <div>
                  <p className="text-sm font-medium">{j.tanggal ? formatTanggal(j.tanggal) : "-"}</p>
                  {j.catatan && (
                    <p className="text-xs text-muted-foreground truncate max-w-[200px]">{j.catatan}</p>
                  )}
                </div>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    STATUS_CLASS[j.status ?? ""] ?? "bg-gray-100 text-gray-700"
                  }`}
                >
                  {STATUS_LABEL[j.status ?? ""] ?? j.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
