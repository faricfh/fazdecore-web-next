import CreateTestimoniButton from "@features/admin/testimoni/components/CreateTestimoniButton";
import TestimoniTableList from "@features/admin/testimoni/components/TestimoniTableList";
import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Testimoni",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const perPage = Number(sp.perPage ?? 10) || 10;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const sort = typeof sp.sort === "string" ? sp.sort : undefined;
  const order = typeof sp.order === "string" ? sp.order : undefined;

  const { data, meta } = await TestimoniService.getListTestimoni({
    page,
    perPage,
    search: q ?? undefined,
    sort: sort && order ? `${sort}:${order}` : sort ?? undefined,
  });

  const total = meta?.total ?? 0;
  const currentPage = meta?.current_page ?? page;
  const currentPerPage = meta?.per_page ?? perPage;

  return (
    <div className="flex flex-col p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Testimoni</h2>
          <p className="text-muted-foreground">Kelola ulasan klien untuk ditampilkan di katalog.</p>
        </div>
        <div>
          <CreateTestimoniButton />
        </div>
      </div>
      <TestimoniTableList data={data} page={currentPage} perPage={currentPerPage} total={total} />
    </div>
  );
}
