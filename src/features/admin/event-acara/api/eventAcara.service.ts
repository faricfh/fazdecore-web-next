import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { EventAcara, EventAcaraFilter } from "@/types/eventAcara";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class EventAcaraService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getList(filter: EventAcaraFilter): Promise<ApiResponse<EventAcara[]>> {
    const params = new URLSearchParams();
    if (filter.page != null) params.append("page", String(filter.page));
    if (filter.perPage != null) params.append("perPage", String(filter.perPage));
    if (filter.id_pesanan != null) params.append("id_pesanan", String(filter.id_pesanan));
    if (filter.judul) params.append("judul", filter.judul);
    if (filter.status) params.append("status", filter.status);
    if (filter.sort) params.append("sort", filter.sort);

    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-acara${params.toString() ? `?${params.toString()}` : ""}`;
    await this.ensureToken();
    return apiClient.get<EventAcara[]>(url, { headers: { Authorization: `Bearer ${this.token}` } });
  }

  static async getAll(): Promise<EventAcara[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-acara?all=true`;
    await this.ensureToken();
    const { data } = await apiClient.get<EventAcara[]>(url, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return data;
  }

  static async getDetail(id: number): Promise<EventAcara | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-acara/${id}`;
      await this.ensureToken();
      const { data } = await apiClient.get<EventAcara>(url, { headers: { Authorization: `Bearer ${this.token}` } });
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.response?.status === StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<EventAcara> {
    const id = body.get("id");
    const url = id ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-acara/${id}` : `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-acara`;
    await this.ensureToken();
    if (id) body.append("_method", "PUT");
    const { data } = await apiClient.post<EventAcara>(url, body, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }

  static async delete(id: number): Promise<EventAcara> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-acara/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<EventAcara>(url, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }
}
