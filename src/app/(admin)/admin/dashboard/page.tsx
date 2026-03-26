import { Metadata } from "next";
import ProdukService from "@features/admin/produk/api/produk.service";
import PaketService from "@features/admin/paket/api/paket.service";
import PelangganService from "@features/admin/pelanggan/api/pelanggan.service";
import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import KomentarService from "@features/admin/komentar/api/komentar.service";
import JadwalService from "@features/admin/jadwal/api/jadwal.service";
import DashboardStats from "@features/admin/dashboard/components/DashboardStats";
import JadwalDashboard from "@features/admin/dashboard/components/JadwalDashboard";
import TestimoniDashboard from "@features/admin/dashboard/components/TestimoniDashboard";
import KomentarDashboard from "@features/admin/dashboard/components/KomentarDashboard";
import { ApiResponse } from "@/types/api";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function Page() {
  const now = new Date();
  const bulan = now.getMonth() + 1;
  const tahun = now.getFullYear();

  const [
    produkRes,
    paketRes,
    pelangganRes,
    testimoniRes,
    komentarPendingRes,
    jadwalTerpesanRes,
    jadwalBulanIniRes,
    testimoniRecentRes,
    komentarRecentRes,
  ] = await Promise.allSettled([
    ProdukService.getListProduk({ page: 1, perPage: 1 }),
    PaketService.getListPaket({ page: 1, perPage: 1 }),
    PelangganService.getList({ page: 1, perPage: 1 }),
    TestimoniService.getListTestimoni({ page: 1, perPage: 1 }),
    KomentarService.getList({ page: 1, perPage: 1, status: "pending" }),
    JadwalService.getListJadwal({ page: 1, perPage: 1, status: "terpesan", bulan, tahun }),
    JadwalService.getListJadwal({ bulan, tahun, perPage: 20 }),
    TestimoniService.getListTestimoni({ page: 1, perPage: 5, sort: "id:desc" }),
    KomentarService.getList({ page: 1, perPage: 5, sort: "id:desc" }),
  ]);

  function getTotal(res: PromiseSettledResult<ApiResponse<unknown[]>>) {
    return res.status === "fulfilled" ? (res.value.meta?.total ?? 0) : 0;
  }

  const totalProduk = getTotal(produkRes);
  const totalPaket = getTotal(paketRes);
  const totalPelanggan = getTotal(pelangganRes);
  const totalTestimoni = getTotal(testimoniRes);
  const totalKomentarPending = getTotal(komentarPendingRes);
  const totalJadwalTerpesan = getTotal(jadwalTerpesanRes);

  const jadwalBulanIni = jadwalBulanIniRes.status === "fulfilled" ? jadwalBulanIniRes.value.data : [];
  const testimoniRecent = testimoniRecentRes.status === "fulfilled" ? testimoniRecentRes.value.data : [];
  const komentarRecent = komentarRecentRes.status === "fulfilled" ? komentarRecentRes.value.data : [];

  return (
    <div className="flex flex-col p-4 gap-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Ringkasan data bisnis Fazdecore.</p>
      </div>

      <DashboardStats
        totalProduk={totalProduk}
        totalPaket={totalPaket}
        totalPelanggan={totalPelanggan}
        totalTestimoni={totalTestimoni}
        totalKomentarPending={totalKomentarPending}
        totalJadwalTerpesan={totalJadwalTerpesan}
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
