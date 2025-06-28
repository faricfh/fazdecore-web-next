import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log('Middleware triggered for:', request.nextUrl.pathname);

  const token = request.cookies.get("token");
  const { pathname } = request.nextUrl;

  // Jika pengguna mencoba mengakses /login dan ada token, arahkan ke /admin/dashboard
  if (pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  // Lindungi semua rute /admin/* kecuali /login
  if (pathname.startsWith("/admin") && pathname !== "/login") {
    // Jika tidak ada token, redirect ke /login
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Izinkan akses jika aturan di atas tidak terpicu
  return NextResponse.next();
}

// Tentukan rute mana yang akan menggunakan middleware ini
export const config = {
  matcher: ["/admin/:path*", "/login"], // Middleware ini akan digunakan untuk semua rute yang diawali dengan /admin/ & /login
};
