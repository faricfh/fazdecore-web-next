import ComponentCard from "@/components/common/ComponentCard";
import FlashAlert from "@/components/ui/alert/FlashAlert";
import KategoriTableList from "@/features/admin/kategori/components/KategoriTableList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Kategori",
};

export default function Page() {
  return (
    <>
      <FlashAlert />
      <div className="space-y-6">
        <ComponentCard
          title={"Daftar Kategori"}
        >
          <KategoriTableList />
        </ComponentCard>
      </div>
    </>
  );
}
