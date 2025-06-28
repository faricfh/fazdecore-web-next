import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Form from "@/features/admin/produk/components/ProdukForm";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Produk",
};

export default function Create() {
  return (
    <>
      <PageBreadcrumb pageTitle="Tambah Produk" />
      <Form/>
    </>
  );
}
