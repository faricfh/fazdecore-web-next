import { httpClient } from "@/lib/httpClient";
import { Kategori, KategoriFilter } from "@/types/kategori";

export default class KategoriService {
  static token: string = "";

  static async getListKategori(filter: KategoriFilter): Promise<Kategori[]> {
    const queryParams = new URLSearchParams();

    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null) queryParams.append("perPage", String(filter.perPage));
    if (filter.nama != null) queryParams.append("nama", filter.nama);

    const queryString = queryParams.toString();
    const url = `${process.env.baseUrl}/api/kategori${queryString ? `?${queryString}` : ""}`;

    return httpClient<Kategori[]>(url);
  }

  static async getAllKategori(): Promise<Kategori[]> {
    const url = `${process.env.baseUrl}/api/kategori/all`;
    return httpClient<Kategori[]>(url);
  }

  static async getDetailKategori(id: number): Promise<Kategori> {
    const url = `${process.env.baseUrl}/api/kategori/view/${id}`;
    return httpClient<Kategori>(url);
  }

  static async save(body: FormData): Promise<Kategori> {
    const id = body.get("id");
    const url = id
      ? `${process.env.baseUrl}/api/kategori/update/${id}`
      : `${process.env.baseUrl}/api/kategori/create`;

    return httpClient<Kategori>(url, {
      method: "POST",
      body,
      token: this.token,
    });
  }

  static async delete(id: number): Promise<Kategori> {
    const url = `${process.env.baseUrl}/api/kategori/delete/${id}`;
    return httpClient<Kategori>(url, {
      method: "DELETE",
      token: this.token,
    });
  }
}