import apiClient from "@/lib/apiClient";
import { TokenService } from "@shared/auth/token.service";
import { DashboardData } from "@features/admin/dashboard/types";

export default class DashboardService {
  static async getDashboard(bulan: number, tahun: number): Promise<DashboardData> {
    const token = await TokenService.getToken();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/admin/dashboard?bulan=${bulan}&tahun=${tahun}`;
    const res = await apiClient.get<DashboardData>(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  }
}
