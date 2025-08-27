import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import UserForm from "@/features/admin/user/components/UserForm";
import UserService from "@features/admin/user/api/user.service";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Edit User",
};

interface UpdateProps {
  searchParams: Promise<{ id: string }>;
}

export default async function Update({ searchParams }: UpdateProps) {
  const { id } = await searchParams;

  const user = await UserService.getDetailUser(Number(id));

  if (!user) {
    notFound();
  }

  return (
    <>
      <PageBreadcrumb pageTitle="Edit User" />
      <FlashAlert />
      <UserForm user={user} />
    </>
  );
}
