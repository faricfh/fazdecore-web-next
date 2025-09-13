import MainLayout from '@/layouts/main/MainLayout';
import '@/styles/main.css'

import Script from "next/script";
import NextTopLoader from 'nextjs-toploader';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <MainLayout>
        <NextTopLoader showSpinner={false} color='#ceac6e' />
        {children}
      </MainLayout>
      <Script src="/background.js" strategy="lazyOnload" />
    </>
  );
}
