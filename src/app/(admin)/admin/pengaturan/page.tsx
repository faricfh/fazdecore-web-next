import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pengaturan",
};

export default function Page() {
  return (
    <>
      <PageBreadcrumb pageTitle="Daftar Pengaturan" />
    </>
  );
}