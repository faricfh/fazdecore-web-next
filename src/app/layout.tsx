import type { Metadata } from "next";
import "./globals.css";
import AppLayout from "@/layouts/AppLayout";
import { QueryProvider } from "@/providers/queryProvider";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "Fazdecore",
    template: "%s | Fazdecore",
  },
  description: "Fazdecore menyediakan layanan dekorasi profesional untuk berbagai acara seperti akad nikah, ulang tahun, khitanan, dan aqiqah. Wujudkan momen spesial Anda dengan dekorasi terbaik.",
  keywords: [
    "dekorasi akad nikah",
    "dekorasi ulang tahun anak",
    "dekorasi khitanan",
    "dekorasi aqiqah",
    "dekorasi acara islami",
    "dekorasi ruangan",
    "sewa dekorasi acara",
    "Fazdecore",
    "dekorasi murah dan elegan"
  ],
  authors: [{ name: "Fazdecore Team", url: "https://fazdecore.com" }],
  creator: "Fazdecore",
  generator: "Next.js",
  metadataBase: new URL("https://fazdecore.com"),
  openGraph: {
    title: "Fazdecore - Dekorasi untuk Akad, Ulang Tahun, Khitanan, Aqiqah",
    description: "Dekorasi elegan dan profesional untuk momen penting Anda. Tersedia layanan dekorasi untuk akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya.",
    url: "https://fazdecore.com",
    siteName: "Fazdecore",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/logo-with-background.jpg",
        width: 1200,
        height: 630,
        alt: "Contoh Dekorasi Fazdecore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fazdecore - Dekorasi Acara Akad, Ulang Tahun, Khitanan, Aqiqah",
    description: "Layanan dekorasi untuk berbagai acara penting. Percayakan dekorasi Anda pada Fazdecore.",
    site: "@fazdecore",
    images: ["/images/logo-with-background.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo-with-background.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <QueryProvider>
          <AppLayout>{children}</AppLayout>
        </QueryProvider>
        <Script src="/background.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
