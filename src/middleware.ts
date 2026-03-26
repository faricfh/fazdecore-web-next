import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROUTES } from "@/constants/routes";

export function middleware(request: NextRequest) {
  console.log("Middleware triggered for:", request.nextUrl.pathname);

  const token = request.cookies.get("token");
  const { pathname } = request.nextUrl;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL!;

  // Jika pengguna mencoba mengakses /login dan ada token, arahkan ke /admin/dashboard
  if (pathname === ROUTES.LOGIN && token) {
    return NextResponse.redirect(new URL(ROUTES.ADMIN.DASHBOARD, baseUrl));
  }

  // Lindungi semua rute /admin/* kecuali /login
  if (pathname.startsWith(ROUTES.ADMIN.ROOT) && pathname !== ROUTES.LOGIN) {
    // Jika tidak ada token, redirect ke /login
    if (!token) {
      return NextResponse.redirect(new URL(ROUTES.LOGIN, baseUrl));
    }
  }

  // Izinkan akses jika aturan di atas tidak terpicu
  return NextResponse.next();
}

// Tentukan rute mana yang akan menggunakan middleware ini
export const config = {
  matcher: ["/admin/:path*", "/login"], // Middleware ini akan digunakan untuk semua rute yang diawali dengan /admin/ & /login
};
