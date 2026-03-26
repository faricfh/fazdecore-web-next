import { Jadwal } from "@features/admin/jadwal/types";
import { Testimoni } from "@features/admin/testimoni/types";

export interface DashboardStats {
  total_produk: number;
  total_paket: number;
  total_pelanggan: number;
  total_testimoni: number;
  total_komentar: number;
  total_jadwal_terpesan: number;
}

export interface DashboardKomentar {
  id?: number | null;
  nama?: string | null;
  uraian?: string | null;
  nama_produk?: string | null;
  rating?: number | null;
}

export interface DashboardData {
  stats: DashboardStats;
  jadwal_bulan_ini: Jadwal[];
  testimoni_terbaru: Testimoni[];
  komentar_terbaru: DashboardKomentar[];
}
