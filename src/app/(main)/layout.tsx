import '@/styles/main.css'

import AppLayout from "@/layouts/AppLayout";
import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AppLayout>{children}</AppLayout>
      <Script src="/background.js" strategy="lazyOnload" />
    </>
  );
}
