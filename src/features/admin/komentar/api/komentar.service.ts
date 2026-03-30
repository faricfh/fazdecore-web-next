import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Komentar, KomentarFilter } from "@/types/komentar";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class KomentarService {
  static async getList(filter: KomentarFilter): Promise<ApiResponse<Komentar[]>> {
    const params = new URLSearchParams();
    if (filter.page != null) params.append("page", String(filter.page));
    if (filter.perPage != null) params.append("perPage", String(filter.perPage));
    if (filter.nama) params.append("nama", filter.nama);
    if (filter.email) params.append("email", filter.email);
    if (filter.status) params.append("status", filter.status);
    if (filter.sort) params.append("sort", filter.sort);

    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/komentar${params.toString() ? `?${params.toString()}` : ""}`;
    const token = await TokenService.getToken();
    return apiClient.get<Komentar[]>(url, { headers: { Authorization: `Bearer ${token}` } });
  }

  static async getDetail(id: number): Promise<Komentar | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/komentar/${id}`;
      const token = await TokenService.getToken();
      const { data } = await apiClient.get<Komentar>(url, { headers: { Authorization: `Bearer ${token}` } });
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.response?.status === StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Komentar> {
    const id = body.get("id");
    const url = id ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/komentar/${id}` : `${process.env.NEXT_PUBLIC_BASE_URL}/api/komentar`;
    const token = await TokenService.getToken();
    if (id) body.append("_method", "PUT");
    const { data } = await apiClient.post<Komentar>(url, body, { headers: { Authorization: `Bearer ${token}` } });
    return data;
  }

  static async delete(id: number): Promise<Komentar> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/komentar/${id}`;
    const token = await TokenService.getToken();
    const { data } = await apiClient.delete<Komentar>(url, { headers: { Authorization: `Bearer ${token}` } });
    return data;
  }
}

