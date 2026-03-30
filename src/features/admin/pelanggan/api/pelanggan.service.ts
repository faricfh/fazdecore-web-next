import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Pelanggan, PelangganFilter } from "@/types/pelanggan";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class PelangganService {
  static async getList(filter: PelangganFilter): Promise<ApiResponse<Pelanggan[]>> {
    const queryParams = new URLSearchParams();

    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null) queryParams.append("perPage", String(filter.perPage));
    if (filter.nama) queryParams.append("nama", filter.nama);
    if (filter.email) queryParams.append("email", filter.email);
    if (filter.telepon) queryParams.append("telepon", filter.telepon);
    if (filter.sort) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pelanggan${queryString ? `?${queryString}` : ""}`;

    const token = await TokenService.getToken();
    return apiClient.get<Pelanggan[]>(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  static async getDetail(id: number): Promise<Pelanggan | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pelanggan/${id}`;
      const token = await TokenService.getToken();
      const { data } = await apiClient.get<Pelanggan>(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.response?.status === StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async getAll(): Promise<Pelanggan[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pelanggan?all=true`;
    const token = await TokenService.getToken();
    const { data } = await apiClient.get<Pelanggan[]>(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }

  static async save(body: FormData): Promise<Pelanggan> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/pelanggan/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/pelanggan`;

    const token = await TokenService.getToken();

    if (id) {
      body.append("_method", "PUT");
    }

    const { data } = await apiClient.post<Pelanggan>(url, body, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return data;
  }

  static async delete(id: number): Promise<Pelanggan> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pelanggan/${id}`;
    const token = await TokenService.getToken();
    const { data } = await apiClient.delete<Pelanggan>(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }
}
