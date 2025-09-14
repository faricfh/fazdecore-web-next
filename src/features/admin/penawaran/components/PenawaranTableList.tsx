"use client";

import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import { SimpleColumn } from "@/components/data-table/types";
import { Penawaran } from "@/types/penawaran";
import PenawaranRowActions from "./PenawaranRowActions";
import PenawaranTableSearch from "./PenawaranTableSearch";

type Props = {
  data: Penawaran[];
  page: number;
  perPage: number;
  total: number;
};

export default function PenawaranTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Penawaran>[] = [
    { key: "nomor", header: "Nomor", className: "min-w-[140px]" },
    { key: "nama_pelanggan", header: "Pelanggan", className: "min-w-[180px]" },
    { key: "subtotal", header: "Subtotal", className: "w-[120px]" },
    { key: "total", header: "Total", className: "w-[120px]" },
    { key: "status", header: "Status", className: "w-[120px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <PenawaranRowActions data={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <PenawaranTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari penawaran..." />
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

