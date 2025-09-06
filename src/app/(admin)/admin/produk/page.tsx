import FlashAlert from "@/components/ui/alert/FlashAlert";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";
import ProdukTableList from "@/features/admin/produk/components/ProdukTableList";
import ProdukService from "@features/admin/produk/api/produk.service";
import { Plus } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Daftar Produk",
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1) || 1;
  const perPage = Number(sp.perPage ?? 10) || 10;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const sort = typeof sp.sort === "string" ? sp.sort : undefined;
  const order = typeof sp.order === "string" ? sp.order : undefined;

  const { data, meta } = await ProdukService.getListProduk({
    page,
    perPage,
    nama: q,
    sort: sort && order ? `${sort}:${order}` : sort ?? undefined,
  });

  const total = meta?.total ?? 0;
  const currentPage = meta?.current_page ?? page;
  const currentPerPage = meta?.per_page ?? perPage;

  return (
    <>
      <div className="flex flex-col gap-4 p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Produk</h2>
            <p className="text-muted-foreground">Berikut daftar produk dekorasi yang sudah ditambahkan ke katalog.</p>
          </div>
          <div>
            <Button asChild>
              <Link href={ROUTES.ADMIN.PRODUK_CREATE}>
                Tambah
                <Plus />
              </Link>
            </Button>
          </div>
        </div>
        <FlashAlert />
        <ProdukTableList data={data} page={currentPage} perPage={currentPerPage} total={total} />
      </div>
    </>
  );
}
