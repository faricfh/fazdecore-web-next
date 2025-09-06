import ComponentCard from "@/components/common/ComponentCard";
import UserTableList from "@/features/admin/user/components/UserTableList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar User",
};

export default function Page() {
  return (
    <>
      <div className="space-y-6">
        <ComponentCard
          title={"Daftar User"}
        >
          <UserTableList />
        </ComponentCard>
      </div>
    </>
  );
}
