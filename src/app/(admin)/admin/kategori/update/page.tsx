import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import KategoriForm from "@/features/admin/kategori/components/KategoriForm";
import KategoriService from "@features/admin/kategori/api/kategori.service";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Edit Kategori",
};

interface UpdateProps {
  searchParams: Promise<{ id: string }>;
}

export default async function Update({ searchParams }: UpdateProps) {
  const { id } = await searchParams;

  const kategori = await KategoriService.getDetailKategori(Number(id));

  if (!kategori) {
    notFound();
  }

  return (
    <>
      <PageBreadcrumb pageTitle="Edit Kategori" />
      <FlashAlert />
      <KategoriForm kategori={kategori} />
    </>
  );
}
