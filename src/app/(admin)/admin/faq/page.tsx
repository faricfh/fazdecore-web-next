import CreateFaqDialogButton from "@features/admin/faq/components/CreateFaqDialogButton";
import FaqTableList from "@features/admin/faq/components/FaqTableList";
import FaqService from "@features/admin/faq/api/faq.service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar FAQ",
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

  const [{ data, meta }, lastUrutan] = await Promise.all([
    FaqService.getListFaq({
      page,
      perPage,
      search: q ?? undefined,
      sort: sort && order ? `${sort}:${order}` : sort ?? undefined,
    }),
    FaqService.getLastUrutan(),
  ]);

  const total = meta?.total ?? 0;
  const currentPage = meta?.current_page ?? page;
  const currentPerPage = meta?.per_page ?? perPage;

  return (
    <div className="flex flex-col p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">FAQ</h2>
          <p className="text-muted-foreground">Kelola pertanyaan yang sering diajukan.</p>
        </div>
        <div>
          <CreateFaqDialogButton defaultUrutan={lastUrutan + 1} />
        </div>
      </div>
      <FaqTableList data={data} page={currentPage} perPage={currentPerPage} total={total} />
    </div>
  );
}
