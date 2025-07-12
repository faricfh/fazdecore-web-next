import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import UserService from "@/services/UserService";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Set Password User",
};

interface SetPasswordProps {
  searchParams: Promise<{ id: string }>;
}

export default async function SetPassword({ searchParams }: SetPasswordProps) {
  const { id } = await searchParams;

  const user = await UserService.getDetailUser(Number(id));

  if (!user) {
    notFound();
  }

  return (
    <>
      <PageBreadcrumb pageTitle="Set Password User" />
      <FlashAlert />
    </>
  );
}
