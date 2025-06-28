import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ProdukForm from "@/features/admin/produk/components/ProdukForm";
import KategoriService from "@/services/KategoriService";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Produk",
};

export default async function Create() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <>
      <PageBreadcrumb pageTitle="Tambah Produk" />
      <ProdukForm listKategori={listKategori} />
    </>
  );
}
