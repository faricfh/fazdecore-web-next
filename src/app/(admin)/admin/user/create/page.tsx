import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import UserForm from "@/features/admin/user/components/UserForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tambah User",
};

export default function Create() {
  return (
    <>
      <PageBreadcrumb pageTitle="Tambah User" />
      <FlashAlert />
      <UserForm />
    </>
  );
}