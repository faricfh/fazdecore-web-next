import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User",
};

export default function Page() {
  return (
    <>
      <PageBreadcrumb pageTitle="Daftar User" />
    </>
  );
}
