import type { Metadata } from "next";
import "./globals.css";
import AppLayout from "@/layouts/AppLayout";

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
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
