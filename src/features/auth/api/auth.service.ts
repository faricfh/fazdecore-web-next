import apiClient from "@/lib/apiClient";
import { AuthLogin, AuthLogout } from "@/types/auth";
import { TokenService } from "@shared/auth/token.service";

export default class AuthService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async login(body: FormData): Promise<AuthLogin> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/login`;

    const { data } = await apiClient.post<AuthLogin>(url, body, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (data?.access_token && data?.expires_in) {
      await TokenService.setToken(data.access_token, {
        path: "/",
        maxAge: data?.expires_in,
      });
    }

    return data;
  }

  static async logout() {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/logout`;
    await this.ensureToken();
    const data: AuthLogout = await apiClient.post(url, null, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    if (data?.success) {
      await TokenService.clearToken();
    }

    return data;
  }
}

