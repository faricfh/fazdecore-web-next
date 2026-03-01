import MainLayout from "@/layouts/main/MainLayout";
import "@/styles/main.css";

import NextTopLoader from "nextjs-toploader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MainLayout>
      <NextTopLoader showSpinner={false} color="#c5a46d" />
      {children}
    </MainLayout>
  );
}
