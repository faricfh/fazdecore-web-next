import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ubah Password",
};

export default async function UbahPassword() {
  return (
    <>
      <PageBreadcrumb pageTitle="Ubah Password" />
      <FlashAlert />
    </>
  );
}
