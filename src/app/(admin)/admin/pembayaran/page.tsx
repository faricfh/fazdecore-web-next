import { Metadata } from "next";
import PembayaranService from "@features/admin/pembayaran/api/pembayaran.service";
import PembayaranTableList from "@/features/admin/pembayaran/components/PembayaranTableList";
import CreatePembayaranDialogButton from "@/features/admin/pembayaran/components/CreatePembayaranDialogButton";

export const metadata: Metadata = { title: "Daftar Pembayaran" };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const perPage = Number(sp.perPage ?? 10) || 10;
  const sort = typeof sp.sort === "string" ? sp.sort : undefined;
  const order = typeof sp.order === "string" ? sp.order : undefined;

  const { data, meta } = await PembayaranService.getList({
    page,
    perPage,
    sort: sort && order ? `${sort}:${order}` : sort ?? undefined,
  });

  const total = meta?.total ?? 0;
  const currentPage = meta?.current_page ?? page;
  const currentPerPage = meta?.per_page ?? perPage;

  return (
    <div className="flex flex-col p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Pembayaran</h2>
          <p className="text-muted-foreground">Kelola pembayaran pesanan.</p>
        </div>
      </div>
      <div className="mb-4 flex justify-end"><CreatePembayaranDialogButton /></div>
      <PembayaranTableList data={data} page={currentPage} perPage={currentPerPage} total={total} />
    </div>
  );
}
