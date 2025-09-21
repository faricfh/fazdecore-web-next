import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Pembayaran, PembayaranFilter } from "@/types/pembayaran";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class PembayaranService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getList(filter: PembayaranFilter): Promise<ApiResponse<Pembayaran[]>> {
    const params = new URLSearchParams();
    if (filter.page != null) params.append("page", String(filter.page));
    if (filter.perPage != null) params.append("perPage", String(filter.perPage));
    if (filter.id_pesanan != null) params.append("id_pesanan", String(filter.id_pesanan));
    if (filter.metode) params.append("metode", filter.metode);
    if (filter.status) params.append("status", filter.status);
    if (filter.sort) params.append("sort", filter.sort);

    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pembayaran${params.toString() ? `?${params.toString()}` : ""}`;
    await this.ensureToken();
    return apiClient.get<Pembayaran[]>(url, { headers: { Authorization: `Bearer ${this.token}` } });
  }

  static async getDetail(id: number): Promise<Pembayaran | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pembayaran/${id}`;
      await this.ensureToken();
      const { data } = await apiClient.get<Pembayaran>(url, { headers: { Authorization: `Bearer ${this.token}` } });
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.response?.status === StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Pembayaran> {
    const id = body.get("id");
    const url = id ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/pembayaran/${id}` : `${process.env.NEXT_PUBLIC_BASE_URL}/api/pembayaran`;
    await this.ensureToken();
    if (id) body.append("_method", "PUT");
    const { data } = await apiClient.post<Pembayaran>(url, body, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }

  static async delete(id: number): Promise<Pembayaran> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pembayaran/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Pembayaran>(url, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }
}

