import GaleriGridList from "@/features/admin/galeri/components/GaleriGridList";
import { Metadata } from "next";
import CreateGaleriDialogButton from "@/features/admin/galeri/components/CreateGaleriDialogButton";
import GaleriService from "@features/admin/galeri/api/galeri.service";

export const metadata: Metadata = {
  title: "Galeri Gambar",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const perPage = Number(sp.perPage ?? 20) || 20;

  const { data, meta } = await GaleriService.getListGaleri({
    page,
    perPage,
  });

  const total = meta?.total ?? 0;
  const currentPage = meta?.current_page ?? page;
  const currentPerPage = meta?.per_page ?? perPage;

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
        <GaleriGridList data={data} page={currentPage} perPage={currentPerPage} total={total} />
      </div>
    </>
  );
}
