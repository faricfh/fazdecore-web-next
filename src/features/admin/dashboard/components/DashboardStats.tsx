import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Package, Layers, Users, Star, MessageCircle, Calendar } from "lucide-react";

const BULAN_INDO = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

interface StatCardProps {
  title: string;
  value: number;
  href: string;
  icon: React.ReactNode;
  description?: string;
}

function StatCard({ title, value, href, icon, description }: StatCardProps) {
  return (
    <Link href={href} className="block">
      <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
            <div className="text-muted-foreground">{icon}</div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value.toLocaleString("id-ID")}</div>
          {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        </CardContent>
      </Card>
    </Link>
  );
}

interface Props {
  totalProduk: number;
  totalPaket: number;
  totalPelanggan: number;
  totalTestimoni: number;
  totalKomentarPending: number;
  totalJadwalTerpesan: number;
  bulan: number;
  tahun: number;
}

export default function DashboardStats({
  totalProduk,
  totalPaket,
  totalPelanggan,
  totalTestimoni,
  totalKomentarPending,
  totalJadwalTerpesan,
  bulan,
  tahun,
}: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        title="Total Produk"
        value={totalProduk}
        href="/admin/produk"
        icon={<Package className="h-4 w-4" />}
        description="Produk dekorasi di katalog"
      />
      <StatCard
        title="Total Paket"
        value={totalPaket}
        href="/admin/paket"
        icon={<Layers className="h-4 w-4" />}
        description="Paket dekorasi tersedia"
      />
      <StatCard
        title="Total Pelanggan"
        value={totalPelanggan}
        href="/admin/pelanggan"
        icon={<Users className="h-4 w-4" />}
        description="Pelanggan terdaftar"
      />
      <StatCard
        title="Total Testimoni"
        value={totalTestimoni}
        href="/admin/testimoni"
        icon={<Star className="h-4 w-4" />}
        description="Testimoni dari pelanggan"
      />
      <StatCard
        title="Komentar Pending"
        value={totalKomentarPending}
        href="/admin/komentar"
        icon={<MessageCircle className="h-4 w-4" />}
        description="Menunggu moderasi"
      />
      <StatCard
        title="Jadwal Terpesan"
        value={totalJadwalTerpesan}
        href="/admin/jadwal"
        icon={<Calendar className="h-4 w-4" />}
        description={`Bulan ${BULAN_INDO[bulan - 1]} ${tahun}`}
      />
    </div>
  );
}
