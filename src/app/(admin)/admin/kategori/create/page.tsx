import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import KategoriForm from "@/features/admin/kategori/components/KategoriForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah Kategori"
}

export default function Create() {
  return (
    <>
      <PageBreadcrumb pageTitle="Tambah Kategori" />
      <FlashAlert />
      <KategoriForm />
    </>
  );
}