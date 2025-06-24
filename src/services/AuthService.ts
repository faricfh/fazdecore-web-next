import apiClient from "@/lib/apiClient";
import { AuthLogin } from "@/types/auth";
import { setCookie } from "cookies-next";

export default class AuthService {
  static token: string = "";

  static async login(body: FormData): Promise<AuthLogin> {
    const url = `${process.env.baseUrl}/api/auth/login`;

    const { data } = await apiClient.post<AuthLogin>(url, body, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (data?.access_token && data?.expires_in) {
      setCookie("token", data?.access_token, {
        path: "/",
        maxAge: data?.expires_in,
      });
    }

    return data;
  }

  static async logout() {
    const url = `${process.env.baseUrl}/api/auth/logout`;

    const { data } = await apiClient.post(url, null, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }
}
