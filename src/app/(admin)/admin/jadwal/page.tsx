import CreateJadwalDialogButton from "@features/admin/jadwal/components/CreateJadwalDialogButton";
import JadwalTableList from "@features/admin/jadwal/components/JadwalTableList";
import JadwalService from "@features/admin/jadwal/api/jadwal.service";
import type { JadwalStatus } from "@features/admin/jadwal/types";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jadwal Ketersediaan",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const perPage = Number(sp.perPage ?? 10) || 10;
  const status = typeof sp.status === "string" ? (sp.status as JadwalStatus) : undefined;
  const dari = typeof sp.dari === "string" ? sp.dari : undefined;
  const sampai = typeof sp.sampai === "string" ? sp.sampai : undefined;
  const sort = typeof sp.sort === "string" ? sp.sort : undefined;
  const order = typeof sp.order === "string" ? sp.order : undefined;

  const { data, meta } = await JadwalService.getListJadwal({
    page,
    perPage,
    status,
    dari,
    sampai,
    sort: sort && order ? `${sort}:${order}` : sort ?? undefined,
  });

  const total = meta?.total ?? 0;
  const currentPage = meta?.current_page ?? page;
  const currentPerPage = meta?.per_page ?? perPage;

  return (
    <div className="flex flex-col p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Jadwal Ketersediaan</h2>
          <p className="text-muted-foreground">Kelola ketersediaan tanggal layanan.</p>
        </div>
        <div>
          <CreateJadwalDialogButton />
        </div>
      </div>
      <JadwalTableList data={data} page={currentPage} perPage={currentPerPage} total={total} />
    </div>
  );
}
