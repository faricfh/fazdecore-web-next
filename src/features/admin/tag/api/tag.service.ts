import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Tag, TagFilter } from "@features/admin/tag/types";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class TagService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getListTag(filter: TagFilter): Promise<ApiResponse<Tag[]>> {
    const queryParams = new URLSearchParams();
    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null) queryParams.append("perPage", String(filter.perPage));
    if (filter.search != null) queryParams.append("search", filter.search);
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/tag${queryString ? `?${queryString}` : ""}`;
    return apiClient.get<Tag[]>(url);
  }

  static async getAllTag(): Promise<Tag[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/tag?all=true`;
    const { data } = await apiClient.get<Tag[]>(url);
    return data;
  }

  static async getDetailTag(id: number): Promise<Tag | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/tag/${id}`;
      const { data } = await apiClient.get<Tag>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Tag> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/tag/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/tag`;

    await this.ensureToken();
    if (id) body.append("_method", "PUT");

    const { data } = await apiClient.post<Tag>(url, body, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return data;
  }

  static async delete(id: number): Promise<Tag> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/tag/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Tag>(url, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return data;
  }
}
