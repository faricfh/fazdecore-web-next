import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Galeri, GaleriFilter } from "@/types/galeri";
import { TokenService } from "@shared/auth/token.service";

export default class GaleriService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getListGaleri(
    filter?: GaleriFilter
  ): Promise<ApiResponse<Galeri[]>> {
    const queryParams = new URLSearchParams();

    if (filter?.page != null) queryParams.append("page", String(filter.page));
    if (filter?.perPage != null)
      queryParams.append("perPage", String(filter.perPage));

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/galeri${
      queryString ? `?${queryString}` : ""
    }`;

    return apiClient.get<Galeri[]>(url);
  }

  static async getAllGaleri(): Promise<Galeri[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/galeri?all=true`;
    const { data } = await apiClient.get<Galeri[]>(url);
    return data;
  }

  static async getDetailGaleri(id: number): Promise<Galeri> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/galeri/${id}`;
    const { data } = await apiClient.get<Galeri>(url);
    return data;
  }

  static async save(body: FormData): Promise<Galeri> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/galeri/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/galeri`;

    await this.ensureToken();

    if (id) {
      body.append('_method', 'PUT');
    }

    const { data } = await apiClient.post<Galeri>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }

  static async delete(id: number): Promise<Galeri> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/galeri/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Galeri>(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
    return data;
  }
}

