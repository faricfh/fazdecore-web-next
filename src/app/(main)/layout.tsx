import '@/styles/main.css'

import AppLayout from "@/layouts/AppLayout";
import Script from "next/script";
import NextTopLoader from 'nextjs-toploader';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AppLayout>
        <NextTopLoader showSpinner={false} color='#ceac6e' />
        {children}
      </AppLayout>
      <Script src="/background.js" strategy="lazyOnload" />
    </>
  );
}
