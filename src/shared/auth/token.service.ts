import { getCookie, setCookie, deleteCookie, OptionsType } from "cookies-next";
import { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

let tokenCache = "";

export class TokenService {
  private static isServer() {
    return typeof window === "undefined";
  }

  private static async getServerCookies() {
    const { cookies } = await import("next/headers");
    return cookies();
  }

  private static getClientToken(): string {
    const token = getCookie("token");
    return typeof token === "string" ? token : token?.toString() || "";
  }

  static async getToken(): Promise<string> {
    if (tokenCache) return tokenCache;

    if (this.isServer()) {
      const cookieStore = await this.getServerCookies();
      tokenCache = cookieStore.get("token")?.value || "";
    } else {
      tokenCache = this.getClientToken();
    }

    return tokenCache;
  }

  static async setToken(
    token: string,
    options?: OptionsType & Partial<ResponseCookie>
  ): Promise<void> {
    tokenCache = token;

    if (this.isServer()) {
      const cookieStore = await this.getServerCookies();
      cookieStore.set("token", token, options);
    } else {
      setCookie("token", token, options);
    }
  }

  static async clearToken(): Promise<void> {
    tokenCache = "";

    if (this.isServer()) {
      const cookieStore = await this.getServerCookies();
      cookieStore.delete("token");
    } else {
      deleteCookie("token");
    }
  }
}

