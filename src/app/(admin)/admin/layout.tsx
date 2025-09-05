import AdminLayout from '@/layouts/admin/AdminLayout';
import '@/styles/shadcn/main.css'

import React from "react";

export default function Layout({
  children,
  breadcrumbs,
}: {
  children: React.ReactNode;
  breadcrumbs: React.ReactNode;
}) {
  return (
    <AdminLayout breadcrumbs={breadcrumbs}>{children}</AdminLayout>
  );
}
