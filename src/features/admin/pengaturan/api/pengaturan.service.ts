import apiClient from "@/lib/apiClient";
import { Pengaturan } from "@/types/pengaturan";
import { TokenService } from "@shared/auth/token.service";

export default class PengaturanService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getDetailPengaturanAll(): Promise<Pengaturan> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pengaturan`;
    const { data } = await apiClient.get<Pengaturan>(url);
    return data;
  }

  static async updateAll(body: FormData) {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/pengaturan`;
    await this.ensureToken();

    body.append('_method', 'PUT');

    const { data } = await apiClient.post<Pengaturan>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }
}

