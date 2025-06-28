import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri",
};

export default function Page() {
  return (
    <>
      <PageBreadcrumb pageTitle="Daftar Galeri" />
    </>
  );
}
