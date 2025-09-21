import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Pesanan, PesananFilter } from "@/types/pesanan";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class PesananService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getList(filter: PesananFilter): Promise<ApiResponse<Pesanan[]>> {
    const params = new URLSearchParams();
    if (filter.page != null) params.append("page", String(filter.page));
    if (filter.perPage != null) params.append("perPage", String(filter.perPage));
    if (filter.id_pelanggan != null) params.append("id_pelanggan", String(filter.id_pelanggan));
    if (filter.kode) params.append("kode", filter.kode);
    if (filter.status) params.append("status", filter.status);
    if (filter.sort) params.append("sort", filter.sort);

    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pesanan${params.toString() ? `?${params.toString()}` : ""}`;
    await this.ensureToken();
    return apiClient.get<Pesanan[]>(url, { headers: { Authorization: `Bearer ${this.token}` } });
  }

  static async getAll(): Promise<Pesanan[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pesanan?all=true`;
    await this.ensureToken();
    const { data } = await apiClient.get<Pesanan[]>(url, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return data;
  }

  static async getDetail(id: number): Promise<Pesanan | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pesanan/${id}`;
      await this.ensureToken();
      const { data } = await apiClient.get<Pesanan>(url, { headers: { Authorization: `Bearer ${this.token}` } });
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.response?.status === StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Pesanan> {
    const id = body.get("id");
    const url = id ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/pesanan/${id}` : `${process.env.NEXT_PUBLIC_BASE_URL}/api/pesanan`;
    await this.ensureToken();
    if (id) body.append("_method", "PUT");
    const { data } = await apiClient.post<Pesanan>(url, body, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }

  static async delete(id: number): Promise<Pesanan> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pesanan/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Pesanan>(url, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }
}
