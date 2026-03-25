import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Testimoni, TestimoniFilter } from "@features/admin/testimoni/types";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class TestimoniService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getListTestimoni(filter: TestimoniFilter): Promise<ApiResponse<Testimoni[]>> {
    const queryParams = new URLSearchParams();
    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null) queryParams.append("perPage", String(filter.perPage));
    if (filter.search != null) queryParams.append("search", filter.search);
    if (filter.is_published != null) queryParams.append("is_published", String(filter.is_published));
    if (filter.is_featured != null) queryParams.append("is_featured", String(filter.is_featured));
    if (filter.rating != null) queryParams.append("rating", String(filter.rating));
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/testimoni${queryString ? `?${queryString}` : ""}`;
    return apiClient.get<Testimoni[]>(url);
  }

  static async getDetailTestimoni(id: number): Promise<Testimoni | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/testimoni/${id}`;
      const { data } = await apiClient.get<Testimoni>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Testimoni> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/testimoni/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/testimoni`;

    await this.ensureToken();
    if (id) body.append("_method", "PUT");

    const { data } = await apiClient.post<Testimoni>(url, body, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return data;
  }

  static async delete(id: number): Promise<Testimoni> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/testimoni/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Testimoni>(url, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return data;
  }
}
