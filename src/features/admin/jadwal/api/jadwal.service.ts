import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Jadwal, JadwalFilter } from "@features/admin/jadwal/types";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class JadwalService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getListJadwal(filter: JadwalFilter): Promise<ApiResponse<Jadwal[]>> {
    const queryParams = new URLSearchParams();
    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null) queryParams.append("perPage", String(filter.perPage));
    if (filter.status != null) queryParams.append("status", filter.status);
    if (filter.dari != null) queryParams.append("dari", filter.dari);
    if (filter.sampai != null) queryParams.append("sampai", filter.sampai);
    if (filter.bulan != null) queryParams.append("bulan", String(filter.bulan));
    if (filter.tahun != null) queryParams.append("tahun", String(filter.tahun));
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal${queryString ? `?${queryString}` : ""}`;
    return apiClient.get<Jadwal[]>(url);
  }

  static async getDetailJadwal(id: number): Promise<Jadwal | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal/${id}`;
      const { data } = await apiClient.get<Jadwal>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: Record<string, unknown>): Promise<Jadwal> {
    const id = body["id"];
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal`;

    await this.ensureToken();

    const { data } = id
      ? await apiClient.put<Jadwal>(url, body, {
          headers: { Authorization: `Bearer ${this.token}` },
        })
      : await apiClient.post<Jadwal>(url, body, {
          headers: { Authorization: `Bearer ${this.token}` },
        });

    return data;
  }

  static async delete(id: number): Promise<Jadwal> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Jadwal>(url, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return data;
  }

  static async cekTanggal(tanggal: string): Promise<{ tersedia: boolean; data: Jadwal | null }> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal/cek-tanggal/${tanggal}`;
    const res = await apiClient.get<Jadwal | null>(url);
    return {
      tersedia: (res as unknown as { tersedia: boolean }).tersedia ?? true,
      data: res.data ?? null,
    };
  }
}
