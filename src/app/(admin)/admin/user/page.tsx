import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import Button from "@/components/ui/button/Button";
import { ROUTES } from "@/constants/routes";
import UserTableList from "@/features/admin/user/components/UserTableList";
import { PlusIcon } from "@/icons";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar User",
};

export default function Page() {
  return (
    <>
      <PageBreadcrumb pageTitle="Daftar User" />
      <FlashAlert />
      <div className="space-y-6">
        <ComponentCard
          title={
            <Button
              href={ROUTES.ADMIN.USER_CREATE}
              size="sm"
              variant="primary"
              startIcon={<PlusIcon />}
            >
              Tambah User
            </Button>
          }
        >
          <UserTableList />
        </ComponentCard>
      </div>
    </>
  );
}
