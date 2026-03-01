import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers/queryProvider";
import { SITE_URL } from "@/constants/site";
import { Toaster } from "@/components/ui/Sonner";
import { FlashToaster } from "@/components/FlashToaster";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const DEFAULT_TITLE = "Jasa Layanan Dekorasi Murah Bandung";
const DEFAULT_DESCRIPTION =
  "Fazdecore menghadirkan jasa layanan dekorasi murah Bandung yang kreatif dan profesional untuk akad nikah, ulang tahun, khitanan, aqiqah, hingga dekorasi rumah.";
const DEFAULT_KEYWORDS = [
  "jasa layanan dekorasi murah bandung",
  "jasa dekorasi murah bandung",
  "layanan dekorasi murah bandung",
  "dekorasi",
  "dekorasi murah",
  "dekorasi bandung",
  "jasa dekorasi bandung",
  "layanan dekorasi",
  "layanan dekorasi murah",
  "layanan dekorasi bandung",
  "sewa dekorasi bandung",
  "vendor dekorasi bandung",
  "dekorasi acara bandung",
  "dekorasi rumah bandung",
  "dekorasi elegan",
  "dekorasi profesional",
  "Fazdecore",
];

export const metadata: Metadata = {
  title: {
    default: `${DEFAULT_TITLE} | Fazdecore`,
    template: "%s | Fazdecore Dekorasi Bandung",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: "Fazdecore Team", url: SITE_URL }],
  creator: "Fazdecore",
  generator: "Next.js",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${DEFAULT_TITLE} | Fazdecore`,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: "Fazdecore",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/logo/logo-square.png",
        width: 1200,
        height: 630,
        alt: "Fazdecore - Layanan Dekorasi Bandung",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEFAULT_TITLE} | Fazdecore`,
    description: DEFAULT_DESCRIPTION,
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
  category: "Dekorasi Bandung",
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
      <body className={`${playfairDisplay.variable} ${poppins.variable}`}>
        <QueryProvider>
          {children}
          <FlashToaster />
          <Toaster richColors position="top-right" closeButton />
        </QueryProvider>
      </body>
    </html>
  );
}
