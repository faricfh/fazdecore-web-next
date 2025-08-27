import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import UserSetPasswordForm from "@/features/admin/user/components/UserSetPasswordForm";
import UserService from "@features/admin/user/api/user.service";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Atur Ulang Password User",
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
      <PageBreadcrumb pageTitle="Atur Ulang Password User" />
      <FlashAlert />
      <UserSetPasswordForm user={user} />
    </>
  );
}
