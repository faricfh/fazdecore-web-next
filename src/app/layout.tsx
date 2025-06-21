import type { Metadata } from "next";
import "./globals.css";
import AppLayout from "@/layouts/AppLayout";
import { QueryProvider } from "@/providers/queryProvider";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Fazdecore",
  description: "Termukan dekorasi untuk momen spesial di fazdecore",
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
