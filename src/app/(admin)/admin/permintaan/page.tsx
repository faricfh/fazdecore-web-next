import PermintaanService from "@features/admin/permintaan/api/permintaan.service";
import PermintaanTableList from "@/features/admin/permintaan/components/PermintaanTableList";
import CreatePermintaanDialogButton from "@/features/admin/permintaan/components/CreatePermintaanDialogButton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Permintaan",
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const perPage = Number(sp.perPage ?? 10) || 10;
  const sort = typeof sp.sort === "string" ? sp.sort : undefined;
  const order = typeof sp.order === "string" ? sp.order : undefined;

  const { data, meta } = await PermintaanService.getList({
    page,
    perPage,
    sort: sort && order ? `${sort}:${order}` : sort ?? undefined,
  });

  const total = meta?.total ?? 0;
  const currentPage = meta?.current_page ?? page;
  const currentPerPage = meta?.per_page ?? perPage;

  return (
    <>
      <div className="flex flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Permintaan</h2>
            <p className="text-muted-foreground">Kelola data permintaan prospek.</p>
          </div>
        </div>
        <div className="mb-4 flex justify-end">
          <CreatePermintaanDialogButton />
        </div>
        <PermintaanTableList data={data} page={currentPage} perPage={currentPerPage} total={total} />
      </div>
    </>
  );
}
