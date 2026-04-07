import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Paket, PaketFilter, PaketItem } from "@features/admin/paket/types";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class PaketService {
  static async getListPaket(filter: PaketFilter): Promise<ApiResponse<Paket[]>> {
    const queryParams = new URLSearchParams();
    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null) queryParams.append("perPage", String(filter.perPage));
    if (filter.search != null) queryParams.append("search", filter.search);
    if (filter.is_active != null) queryParams.append("is_active", String(filter.is_active));
    if (filter.is_featured != null) queryParams.append("is_featured", String(filter.is_featured));
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket${queryString ? `?${queryString}` : ""}`;
    return apiClient.get<Paket[]>(url);
  }

  static async getAllPaket(): Promise<Paket[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket?all=true`;
    const { data } = await apiClient.get<Paket[]>(url);
    return data;
  }

  static async getDetailPaket(id: number): Promise<Paket | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket/${id}`;
      const { data } = await apiClient.get<Paket>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async getDetailPaketBySlug(slug: string): Promise<Paket | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket/by-slug/${slug}`;
      const { data } = await apiClient.get<Paket>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Paket> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket`;

    const token = await TokenService.getToken();
    if (id) body.append("_method", "PUT");

    const { data } = await apiClient.post<Paket>(url, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }

  static async getLastUrutan(): Promise<number> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket/last-urutan`;
    const { data } = await apiClient.get<{ urutan: number }>(url);
    return data?.urutan ?? 0;
  }

  static async delete(id: number): Promise<Paket> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket/${id}`;
    const token = await TokenService.getToken();
    const { data } = await apiClient.delete<Paket>(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }

  // Paket Items
  static async getItemsPaket(paketId: number): Promise<PaketItem[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket/${paketId}/items`;
    const { data } = await apiClient.get<PaketItem[]>(url);
    return data;
  }

  static async saveItem(body: Record<string, unknown>): Promise<PaketItem> {
    const id = body["id"];
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket-item/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket-item`;

    const token = await TokenService.getToken();

    const { data } = id
      ? await apiClient.put<PaketItem>(url, body, {
          headers: { Authorization: `Bearer ${token}` },
        })
      : await apiClient.post<PaketItem>(url, body, {
          headers: { Authorization: `Bearer ${token}` },
        });

    return data;
  }

  static async deleteItem(id: number): Promise<PaketItem> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket-item/${id}`;
    const token = await TokenService.getToken();
    const { data } = await apiClient.delete<PaketItem>(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }
}
