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
      <div className="flex flex-col p-4">
        <PengaturanForm pengaturan={pengaturan} />

      </div>
    </>
  );
}
