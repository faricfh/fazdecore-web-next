import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/providers/queryProvider";
import { SITE_URL } from "@/constants/site";
import { Toaster } from "@/components/ui/Sonner";
import { FlashToaster } from "@/components/FlashToaster";

export const metadata: Metadata = {
  title: {
    default: "Fazdecore",
    template: "%s | Fazdecore",
  },
  description:
    "Fazdecore menyediakan layanan dekorasi profesional untuk berbagai acara seperti akad nikah, ulang tahun, khitanan, dan aqiqah. Wujudkan momen spesial Anda dengan dekorasi terbaik.",
  keywords: [
    "dekorasi akad nikah",
    "dekorasi ulang tahun anak",
    "dekorasi khitanan",
    "dekorasi aqiqah",
    "dekorasi ruangan",
    "sewa dekorasi acara",
    "Fazdecore",
    "dekorasi murah dan elegan",
  ],
  authors: [{ name: "Fazdecore Team", url: SITE_URL }],
  // Note: url above overridden by metadataBase + SITE_URL but kept for completeness.
  creator: "Fazdecore",
  generator: "Next.js",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Fazdecore - Dekorasi untuk Akad, Ulang Tahun, Khitanan, Aqiqah",
    description:
      "Dekorasi elegan dan profesional untuk momen penting Anda. Tersedia layanan dekorasi untuk akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya.",
    url: SITE_URL,
    siteName: "Fazdecore",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/logo/logo-square.png",
        width: 1200,
        height: 630,
        alt: "Dekorasi Fazdecore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fazdecore - Dekorasi Acara Akad, Ulang Tahun, Khitanan, Aqiqah",
    description:
      "Layanan dekorasi untuk berbagai acara penting. Percayakan dekorasi Anda pada Fazdecore.",
    site: "@fazdecore",
    images: ["/images/logo/logo-square.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    title: "Fazdecore",
    statusBarStyle: "default",
  },
  manifest: "/manifest.webmanifest",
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
          {children}
          <FlashToaster />
          <Toaster richColors position="top-right" closeButton />
        </QueryProvider>
      </body>
    </html>
  );
}