import apiClient from "@/lib/apiClient";
import { Pengaturan } from "@/types/pengaturan";
import { TokenService } from "./TokenService";

export default class PengaturanService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getDetailPengaturanAll(): Promise<Pengaturan> {
    const url = `${process.env.baseUrl}/api/pengaturan/view-all`;
    const { data } = await apiClient.get<Pengaturan>(url);
    return data;
  }

  static async updateAll(body: FormData) {
    const url = `${process.env.baseUrl}/api/pengaturan/update-all`;
    console.log(url);
    await this.ensureToken();
    const { data } = await apiClient.post<Pengaturan>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }
}
