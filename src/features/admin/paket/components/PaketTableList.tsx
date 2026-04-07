"use client";

import Image from "next/image";
import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { Paket } from "@features/admin/paket/types";
import PaketRowActions from "./PaketRowActions";
import PaketTableSearch from "./PaketTableSearch";

type Props = {
  data: Paket[];
  page: number;
  perPage: number;
  total: number;
};

function formatRupiah(amount: number | null | undefined) {
  if (amount == null) return "-";
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}

export default function PaketTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Paket>[] = [
    {
      key: "url_gambar",
      header: "Gambar",
      className: "w-[80px]",
      render: (p) =>
        p.url_gambar ? (
          <div className="w-[60px] h-[60px] overflow-hidden rounded bg-gray-100">
            <Image src={p.url_gambar} alt={p.nama ?? "gambar"} width={60} height={60} className="object-cover w-full h-full" />
          </div>
        ) : (
          <span className="text-gray-400 italic text-xs">Tidak ada</span>
        ),
    },
    { key: "nama", header: "Nama", sortable: true, className: "min-w-[150px]" },
    {
      key: "harga_min",
      header: "Harga",
      className: "min-w-[200px]",
      render: (p) => (
        <span className="text-sm">
          {formatRupiah(p.harga_min)} – {formatRupiah(p.harga_max)}
        </span>
      ),
    },
    {
      key: "is_active",
      header: "Status",
      className: "w-[100px]",
      render: (p) => (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            p.is_active
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
              : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
          }`}
        >
          {p.is_active ? "Aktif" : "Nonaktif"}
        </span>
      ),
    },
    {
      key: "is_featured",
      header: "Unggulan",
      className: "w-[100px]",
      render: (p) =>
        p.is_featured ? (
          <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
            Unggulan
          </span>
        ) : (
          <span className="text-muted-foreground text-xs">-</span>
        ),
    },
    {
      key: "jumlah_item",
      header: "Jml. Item",
      className: "w-[90px] text-center",
      render: (p) => (
        <span className="text-center block tabular-nums">
          {p.jumlah_item ?? (p.items?.length ?? 0)}
        </span>
      ),
    },
    {
      key: "urutan",
      header: "Urutan",
      className: "w-[80px] text-center",
      render: (p) => <span className="text-center block">{p.urutan ?? 0}</span>,
    },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <PaketRowActions paket={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <PaketTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari nama paket..." />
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
