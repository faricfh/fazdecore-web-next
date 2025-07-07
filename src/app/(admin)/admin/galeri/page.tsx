import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import ComponentCard from "@/components/common/ComponentCard";
import GaleriForm from "@/features/admin/galeri/components/GaleriForm";
import GaleriGridList from "@/features/admin/galeri/components/GaleriGridList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri Gambar",
};

export default function Page() {
  return (
    <>
      <PageBreadcrumb pageTitle="Galeri" />
      <FlashAlert />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form di sebelah kiri */}
        <div className="md:col-span-1">
          <GaleriForm />
        </div>

        {/* Grid di sebelah kanan */}
        <div className="md:col-span-2">
          <ComponentCard title="Daftar Galeri">
            <GaleriGridList />
          </ComponentCard>
        </div>
      </div>
    </>
  );
}
