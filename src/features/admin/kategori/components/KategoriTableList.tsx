"use client";

import Image from "next/image";
import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { Kategori } from "@/types/kategori";
import Link from "next/link";
import KategoriTableSearch from "./KategoriTableSearch";
import KategoriRowActions from "./KategoriRowActions";

type Props = {
  data: Kategori[];
  page: number;
  perPage: number;
  total: number;
};

export default function KategoriTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Kategori>[] = [
    {
      key: "url_gambar",
      header: "Gambar",
      className: "w-[100px]",
      render: (kategori) =>
        kategori.url_gambar ? (
          <div className="w-[60px] h-[60px] overflow-hidden rounded bg-gray-100">
            <Image
              src={kategori.url_gambar}
              alt={kategori.nama ?? "gambar"}
              width={60}
              height={60}
              className="object-cover w-full h-full"
            />
          </div>
        ) : (
          <span className="text-gray-400 italic">Tidak ada gambar</span>
        ),
    },
    { key: "nama", header: "Nama", sortable: true, className: "min-w-[200px]" },
    {
      key: "jumlah_produk",
      header: "Jumlah Produk",
      className: "w-[150px]",
      render: (k) => (
        <Link href={`/admin/produk?id_kategori=${k.id}`}>{k.jumlah_produk ?? 0}</Link>
      ),
    },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (k) => (
        <div className="flex justify-center">
          <KategoriRowActions kategori={k} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <KategoriTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari nama kategori..." />
      </div>

      <DataTable
        data={data}
        columns={columns}
        queryKeys={{ page: "page", perPage: "perPage", search: "q", sort: "sort", order: "order" }}
      />

      <DataTablePagination
        page={page}
        perPage={perPage}
        total={total}
        queryKeys={{ page: "page", perPage: "perPage" }}
      />
    </div>
  );
}
