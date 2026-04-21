"use client";

import Image from "next/image";
import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { Testimoni } from "@features/admin/testimoni/types";
import TestimoniRowActions from "./TestimoniRowActions";
import TestimoniTableSearch from "./TestimoniTableSearch";

type Props = {
  data: Testimoni[];
  page: number;
  perPage: number;
  total: number;
};

export default function TestimoniTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Testimoni>[] = [
    {
      key: "url_foto_klien",
      header: "Foto",
      className: "w-[70px]",
      render: (t) =>
        t.url_foto_klien ? (
          <div className="w-[50px] h-[50px] overflow-hidden rounded-full bg-gray-100">
            <Image src={t.url_foto_klien} alt={t.nama_klien ?? "foto"} width={50} height={50} className="object-cover w-full h-full" />
          </div>
        ) : (
          <div className="w-[50px] h-[50px] rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">
            ?
          </div>
        ),
    },
    { key: "nama_klien", header: "Nama Klien", sortable: true, className: "min-w-[130px]" },
    {
      key: "rating",
      header: "Rating",
      className: "w-[80px]",
      render: (t) => <span>{"⭐".repeat(t.rating ?? 0)}</span>,
    },
    {
      key: "pesan",
      header: "Pesan",
      className: "min-w-[200px] max-w-[320px]",
      render: (t) => (
        <span className="text-sm line-clamp-3 text-muted-foreground break-words whitespace-normal">{t.pesan ?? "-"}</span>
      ),
    },
    {
      key: "acara",
      header: "Acara",
      className: "w-[120px]",
      render: (t) => <span className="text-sm">{t.acara ?? "-"}</span>,
    },
    {
      key: "is_published",
      header: "Status",
      className: "w-[110px]",
      render: (t) => (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            t.is_published
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
              : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
          }`}
        >
          {t.is_published ? "Dipublikasikan" : "Draft"}
        </span>
      ),
    },
    {
      key: "is_featured",
      header: "Di Beranda",
      className: "w-[110px]",
      render: (t) => (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            t.is_featured
              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
              : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
          }`}
        >
          {t.is_featured ? "Ditampilkan" : "Tidak"}
        </span>
      ),
    },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (t) => (
        <div className="flex justify-center">
          <TestimoniRowActions testimoni={t} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <TestimoniTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari nama klien..." />
      </div>
      <DataTable
        data={data}
        columns={columns}
        queryKeys={{ page: "page", perPage: "perPage", search: "q", sort: "sort", order: "order" }}
      />
      <DataTablePagination page={page} perPage={perPage} total={total} queryKeys={{ page: "page", perPage: "perPage" }} />
    </div>
  );
}
