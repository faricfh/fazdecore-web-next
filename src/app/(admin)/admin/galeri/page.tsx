import GaleriGridList from "@/features/admin/galeri/components/GaleriGridList";
import { Metadata } from "next";
import CreateGaleriDialogButton from "@/features/admin/galeri/components/CreateGaleriDialogButton";

export const metadata: Metadata = {
  title: "Galeri Gambar",
};

export default function Page() {
  return (
    <>
      <div className="flex flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Galeri</h2>
            <p className="text-muted-foreground">Kelola gambar galeri untuk katalog.</p>
          </div>
          <div>
            <CreateGaleriDialogButton />
          </div>
        </div>
        <GaleriGridList />
      </div>
    </>
  );
}
