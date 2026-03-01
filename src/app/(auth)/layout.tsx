import '@/styles/shadcn/main.css'
import NextTopLoader from 'nextjs-toploader';
import { Metadata } from "next";

import React from "react";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-snippet": -1,
    },
  },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <NextTopLoader showSpinner={false} color='var(--primary)' />
        {children}
      </div>
    </div>
  );
}
