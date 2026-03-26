import { Metadata } from "next";
import DashboardService from "@features/admin/dashboard/api/dashboard.service";
import DashboardStats from "@features/admin/dashboard/components/DashboardStats";
import JadwalDashboard from "@features/admin/dashboard/components/JadwalDashboard";
import TestimoniDashboard from "@features/admin/dashboard/components/TestimoniDashboard";
import KomentarDashboard from "@features/admin/dashboard/components/KomentarDashboard";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function Page() {
  const now = new Date();
  const bulan = now.getMonth() + 1;
  const tahun = now.getFullYear();

  const data = await DashboardService.getDashboard(bulan, tahun).catch(() => null);

  const stats = data?.stats;
  const jadwalBulanIni = data?.jadwal_bulan_ini ?? [];
  const testimoniRecent = data?.testimoni_terbaru ?? [];
  const komentarRecent = data?.komentar_terbaru ?? [];

  return (
    <div className="flex flex-col p-4 gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Ringkasan data bisnis Fazdecore.</p>
      </div>

      <DashboardStats
        totalProduk={stats?.total_produk ?? 0}
        totalPaket={stats?.total_paket ?? 0}
        totalPelanggan={stats?.total_pelanggan ?? 0}
        totalTestimoni={stats?.total_testimoni ?? 0}
        totalKomentar={stats?.total_komentar ?? 0}
        totalJadwalTerpesan={stats?.total_jadwal_terpesan ?? 0}
        bulan={bulan}
        tahun={tahun}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <JadwalDashboard jadwal={jadwalBulanIni} bulan={bulan} tahun={tahun} />
        <TestimoniDashboard testimoni={testimoniRecent} />
      </div>

      <KomentarDashboard komentar={komentarRecent} />
    </div>
  );
}
