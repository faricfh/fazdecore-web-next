import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Kategori, KategoriFilter } from "@/types/kategori";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class KategoriService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getListKategori(
    filter: KategoriFilter
  ): Promise<ApiResponse<Kategori[]>> {
    const queryParams = new URLSearchParams();

    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null)
      queryParams.append("perPage", String(filter.perPage));
    if (filter.nama != null) queryParams.append("nama", filter.nama);
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/kategori${
      queryString ? `?${queryString}` : ""
    }`;

    return apiClient.get<Kategori[]>(url);
  }

  static async getAllKategori(): Promise<Kategori[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/kategori?all=true`;
    const { data } = await apiClient.get<Kategori[]>(url);
    return data;
  }

  static async getDetailKategori(id: number): Promise<Kategori | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/kategori/${id}`;
      const { data } = await apiClient.get<Kategori>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Kategori> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/kategori/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/kategori`;

    await this.ensureToken();

    if (id) {
      body.append('_method', 'PUT');
    }

    const { data } = await apiClient.post<Kategori>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }

  static async delete(id: number): Promise<Kategori> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/kategori/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Kategori>(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
    return data;
  }
}
