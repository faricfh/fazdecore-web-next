import AdminLayout from '@/layouts/admin/AdminLayout';
import '@/styles/shadcn/main.css'
import NextTopLoader from 'nextjs-toploader';

import React from "react";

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
