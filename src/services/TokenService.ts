import { getCookie, setCookie, deleteCookie, OptionsType } from "cookies-next";

let tokenCache = "";

export class TokenService {
  private static isServer() {
    return typeof window === "undefined";
  }

  private static getServerCookies() {
    const { cookies } = require("next/headers"); // dynamic import
    return cookies();
  }

  private static getClientToken(): string {
    const token = getCookie("token");
    return typeof token === "string" ? token : token?.toString() || "";
  }

  static getToken(): string {
    if (tokenCache) return tokenCache;

    if (this.isServer()) {
      const cookieStore = this.getServerCookies();
      tokenCache = cookieStore.get("token")?.value || "";
    } else {
      tokenCache = this.getClientToken();
    }

    return tokenCache;
  }

  static setToken(token: string, options?: unknown): void {
    tokenCache = token;

    if (this.isServer()) {
      const cookieStore = this.getServerCookies();
      cookieStore.set("token", token, options);
    } else {
      setCookie("token", token, options as OptionsType);
    }
  }

  static clearToken(): void {
    tokenCache = "";

    if (this.isServer()) {
      const cookieStore = this.getServerCookies();
      cookieStore.delete("token");
    } else {
      deleteCookie("token");
    }
  }
}
