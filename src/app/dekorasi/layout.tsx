import type { Metadata } from "next";
import QueryProvider from "@/providers/queryProvider";

export const metadata: Metadata = {
  title: "FazDecore - Dekorasi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <QueryProvider>{children}</QueryProvider>;
}
