import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import PengaturanForm from "@/features/admin/pengaturan/components/PengaturanForm";
import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pengaturan",
};

export default async function Page() {
  const pengaturan = await PengaturanService.getDetailPengaturanAll();

  return (
    <>
      <PageBreadcrumb pageTitle="Pengaturan" />
      <FlashAlert />
      <PengaturanForm pengaturan={pengaturan} />
    </>
  );
}
