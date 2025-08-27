import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import ProdukForm from "@/features/admin/produk/components/ProdukForm";
import KategoriService from "@features/admin/kategori/api/kategori.service";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Produk",
};

export default async function Create() {
  const listKategori = await KategoriService.getAllKategori();

  return (
    <>
      <PageBreadcrumb pageTitle="Tambah Produk" />
      <FlashAlert />
      <ProdukForm listKategori={listKategori} />
    </>
  );
}
