import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROUTES } from "@/constants/routes";

export function middleware(request: NextRequest) {
  console.log('Middleware triggered for:', request.nextUrl.pathname);

  const token = request.cookies.get("token");
  const { pathname } = request.nextUrl;

  // Jika pengguna mencoba mengakses /login dan ada token, arahkan ke /admin/dashboard
  if (pathname === ROUTES.LOGIN && token) {
    const url = request.nextUrl.clone();
    url.pathname = ROUTES.ADMIN.DASHBOARD;
    return NextResponse.redirect(url);
  }

  // Lindungi semua rute /admin/* kecuali /login
  if (pathname.startsWith(ROUTES.ADMIN.ROOT) && pathname !== ROUTES.LOGIN) {
    // Jika tidak ada token, redirect ke /login
    if (!token) {
      const url = request.nextUrl.clone();
      url.pathname = ROUTES.LOGIN;
      return NextResponse.redirect(url);
    }
  }

  // Izinkan akses jika aturan di atas tidak terpicu
  return NextResponse.next();
}

// Tentukan rute mana yang akan menggunakan middleware ini
export const config = {
  matcher: ["/admin/:path*", "/login"], // Middleware ini akan digunakan untuk semua rute yang diawali dengan /admin/ & /login
};
