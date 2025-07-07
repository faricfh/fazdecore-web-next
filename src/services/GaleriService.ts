import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Galeri, GaleriFilter } from "@/types/galeri";
import { getCookie } from "cookies-next";

export default class GaleriService {
  static token: string = "";
  
  static async ensureToken() {
    if (!this.token) {
      const value = await getCookie("token");
      this.token = value?.toString() || "";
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
    const url = `${process.env.baseUrl}/api/galeri${queryString ? `?${queryString}` : ""}`;

    return apiClient.get<Galeri[]>(url);
  }

  static async getAllGaleri(): Promise<Galeri[]> {
    const url = `${process.env.baseUrl}/api/galeri/all`;
    const { data } = await apiClient.get<Galeri[]>(url);
    return data;
  }

  static async getDetailGaleri(id: number): Promise<Galeri> {
    const url = `${process.env.baseUrl}/api/galeri/view/${id}`;
    const { data } = await apiClient.get<Galeri>(url);
    return data;
  }

  static async save(body: FormData): Promise<Galeri> {
    const id = body.get("id");
    const url = id
      ? `${process.env.baseUrl}/api/galeri/update/${id}`
      : `${process.env.baseUrl}/api/galeri/create`;

    await this.ensureToken();

    const { data } = await apiClient.post<Galeri>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }

  static async delete(id: number): Promise<Galeri> {
    const url = `${process.env.baseUrl}/api/galeri/delete/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Galeri>(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
    return data;
  }
}
