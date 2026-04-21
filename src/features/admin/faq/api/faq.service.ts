import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Faq, FaqFilter } from "@features/admin/faq/types";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class FaqService {
  static async getListFaq(filter: FaqFilter): Promise<ApiResponse<Faq[]>> {
    const queryParams = new URLSearchParams();
    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null) queryParams.append("perPage", String(filter.perPage));
    if (filter.search != null) queryParams.append("search", filter.search);
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/faq${queryString ? `?${queryString}` : ""}`;
    return apiClient.get<Faq[]>(url);
  }

  static async getDetailFaq(id: number): Promise<Faq | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/faq/${id}`;
      const { data } = await apiClient.get<Faq>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async getLastUrutan(): Promise<number> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/faq/last-urutan`;
    const { data } = await apiClient.get<{ urutan: number }>(url);
    return data?.urutan ?? 0;
  }

  static async save(body: FormData): Promise<Faq> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/faq/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/faq`;

    const token = await TokenService.getToken();
    if (id) body.append("_method", "PUT");

    const { data } = await apiClient.post<Faq>(url, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }

  static async delete(id: number): Promise<Faq> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/faq/${id}`;
    const token = await TokenService.getToken();
    const { data } = await apiClient.delete<Faq>(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  }
}
