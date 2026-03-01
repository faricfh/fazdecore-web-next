import AdminLayout from '@/layouts/admin/AdminLayout';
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

export default function Layout({
  children,
  breadcrumbs,
}: {
  children: React.ReactNode;
  breadcrumbs: React.ReactNode;
}) {
  return (
    <AdminLayout breadcrumbs={breadcrumbs}>
      <NextTopLoader showSpinner={false} color='var(--primary)' />
      {children}
    </AdminLayout>
  );
}
