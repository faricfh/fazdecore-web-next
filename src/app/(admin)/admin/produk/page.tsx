import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import Button from "@/components/ui/button/Button";
import { ROUTES } from "@/constants/routes";
import ProdukTableList from "@/features/admin/produk/components/ProdukTableList";
import { PlusIcon } from "@/icons";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Produk",
};

export default function Page() {
  return (
    <>
      <PageBreadcrumb pageTitle="Daftar Produk" />
      <FlashAlert />
      <div className="space-y-6">
        <ComponentCard
          title={
            <Button
              href={ROUTES.ADMIN.PRODUK_CREATE}
              size="sm"
              variant="primary"
              startIcon={<PlusIcon />}
            >
              Tambah Produk
            </Button>
          }
        >
          <ProdukTableList />
        </ComponentCard>
      </div>
    </>
  );
}
