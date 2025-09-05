import AdminLayout from '@/layouts/admin/AdminLayout';
import '@/styles/shadcn/main.css'

import React from "react";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminLayout>{children}</AdminLayout>
  );
}
