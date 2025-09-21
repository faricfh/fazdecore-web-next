import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { EventTim, EventTimFilter } from "@/types/eventTim";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class EventTimService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getList(filter: EventTimFilter): Promise<ApiResponse<EventTim[]>> {
    const params = new URLSearchParams();
    if (filter.page != null) params.append("page", String(filter.page));
    if (filter.perPage != null) params.append("perPage", String(filter.perPage));
    if (filter.id_event_acara != null) params.append("id_event_acara", String(filter.id_event_acara));
    if (filter.id_user != null) params.append("id_user", String(filter.id_user));
    if (filter.peran) params.append("peran", filter.peran);
    if (filter.sort) params.append("sort", filter.sort);

    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-tim${params.toString() ? `?${params.toString()}` : ""}`;
    await this.ensureToken();
    return apiClient.get<EventTim[]>(url, { headers: { Authorization: `Bearer ${this.token}` } });
  }

  static async getDetail(id: number): Promise<EventTim | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-tim/${id}`;
      await this.ensureToken();
      const { data } = await apiClient.get<EventTim>(url, { headers: { Authorization: `Bearer ${this.token}` } });
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.response?.status === StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<EventTim> {
    const id = body.get("id");
    const url = id ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-tim/${id}` : `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-tim`;
    await this.ensureToken();
    if (id) body.append("_method", "PUT");
    const { data } = await apiClient.post<EventTim>(url, body, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }

  static async delete(id: number): Promise<EventTim> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/event-tim/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<EventTim>(url, { headers: { Authorization: `Bearer ${this.token}` } });
    return data;
  }
}

