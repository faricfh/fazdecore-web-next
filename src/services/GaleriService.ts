import { httpClient } from "@/lib/httpClient";
import { Galeri, GaleriFilter } from "@/types/galeri";

export default class GaleriService {
  static token: string = "";

  static async getListGaleri(filter?: GaleriFilter): Promise<Galeri[]> {
    const queryParams = new URLSearchParams();

    if (filter?.page != null) queryParams.append("page", String(filter.page));
    if (filter?.perPage != null) queryParams.append("perPage", String(filter.perPage));

    const queryString = queryParams.toString();
    const url = `${process.env.baseUrl}/api/galeri${queryString ? `?${queryString}` : ""}`;

    return httpClient<Galeri[]>(url);
  }

  static async getAllGaleri(): Promise<Galeri[]> {
    const url = `${process.env.baseUrl}/api/galeri/all`;
    return httpClient<Galeri[]>(url);
  }

  static async getDetailGaleri(id: number): Promise<Galeri> {
    const url = `${process.env.baseUrl}/api/galeri/view/${id}`;
    return httpClient<Galeri>(url);
  }

  static async save(body: FormData): Promise<Galeri> {
    const id = body.get("id");
    const url = id
      ? `${process.env.baseUrl}/api/galeri/update/${id}`
      : `${process.env.baseUrl}/api/galeri/create`;

    return httpClient<Galeri>(url, {
      method: "POST",
      body,
      token: this.token,
    });
  }

  static async delete(id: number): Promise<Galeri> {
    const url = `${process.env.baseUrl}/api/galeri/delete/${id}`;
    return httpClient<Galeri>(url, {
      method: "DELETE",
      token: this.token,
    });
  }
}