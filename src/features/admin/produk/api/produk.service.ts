import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { Produk, ProdukFilter } from "@/types/produk";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class ProdukService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getListProduk(
    filter: ProdukFilter
  ): Promise<ApiResponse<Produk[]>> {
    const queryParams = new URLSearchParams();

    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null)
      queryParams.append("perPage", String(filter.perPage));
    if (filter.id_kategori != null)
      queryParams.append("id_kategori", String(filter.id_kategori));
    if (filter.nama != null) queryParams.append("nama", filter.nama);
    if (filter.kategori != null)
      queryParams.append("kategori", filter.kategori);
    if (filter.harga_min != null)
      queryParams.append("harga_min", String(filter.harga_min));
    if (filter.harga_max != null)
      queryParams.append("harga_max", String(filter.harga_max));
    if (filter.id_not_in != null)
      queryParams.append("id_not_in", String(filter.id_not_in));
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/produk${
      queryString ? "?" + queryString : ""
    }`;

    return apiClient.get<Produk[]>(url);
  }

  static async getDetailProduk(id: number): Promise<Produk | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/produk/${id}`;
      const { data } = await apiClient.get<Produk>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async getDetailProdukBySlug(slug: string): Promise<Produk | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/produk/by-slug/${slug}`;
      const { data } = await apiClient.get<Produk>(url);
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<Produk> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/produk/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/produk`;

    await this.ensureToken();

    if (id) {
      body.append('_method', 'PUT');
    }

    const { data } = await apiClient.post<Produk>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }

  static async updateJumlahLihat(id: number): Promise<Produk> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/produk/${id}/lihat`;
    const { data } = await apiClient.post<Produk>(url);
    return data;
  }

  static async delete(id: number): Promise<Produk> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/produk/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<Produk>(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
    return data;
  }
}

