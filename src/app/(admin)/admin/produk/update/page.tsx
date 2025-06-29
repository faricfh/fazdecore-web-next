import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ProdukForm from "@/features/admin/produk/components/ProdukForm";
import KategoriService from "@/services/KategoriService";
import ProdukService from "@/services/ProdukService";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Edit Produk"
}

interface UpdateProps {
  searchParams: Promise<{ id: string }>;
}

export default async function Update({ searchParams }: UpdateProps) {
  const { id } = await searchParams;

  const listKategori = await KategoriService.getAllKategori();

  const produk = await ProdukService.getDetailProduk(Number(id));

  if (!produk) {
    notFound()
  }

  return (
    <>
      <PageBreadcrumb pageTitle="Edit Produk" />
      <ProdukForm listKategori={listKategori} produk={produk} />
    </>
  );
}