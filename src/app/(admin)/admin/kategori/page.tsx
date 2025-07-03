import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import Button from "@/components/ui/button/Button";
import { ROUTES } from "@/constants/routes";
import KategoriTableList from "@/features/admin/kategori/components/KategoriTableList";
import { PlusIcon } from "@/icons";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Kategori",
};

export default function Page() {
  return (
    <>
      <PageBreadcrumb pageTitle="Daftar Kategori" />
      <FlashAlert />
      <div className="space-y-6">
        <ComponentCard
          title={
            <Button
              href={ROUTES.ADMIN.KATEGORI_CREATE}
              size="sm"
              variant="primary"
              startIcon={<PlusIcon />}
            >
              Tambah Kategori
            </Button>
          }
        >
          <KategoriTableList />
        </ComponentCard>
      </div>
    </>
  );
}
