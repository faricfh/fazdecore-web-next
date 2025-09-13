export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fazdecore.com").replace(/\/+$/, "");

export const ABSOLUTE_URL = (path: string) =>
  SITE_URL + (path.startsWith("/") ? "" : "/") + path;

export const SITE_LOGO = ABSOLUTE_URL("/images/logo/logo-square.png");

