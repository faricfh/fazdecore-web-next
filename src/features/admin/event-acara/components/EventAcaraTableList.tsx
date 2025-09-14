"use client";

import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import { SimpleColumn } from "@/components/data-table/types";
import { EventAcara } from "@/types/eventAcara";
import EventAcaraRowActions from "./EventAcaraRowActions";
import EventAcaraTableSearch from "./EventAcaraTableSearch";

type Props = { data: EventAcara[]; page: number; perPage: number; total: number };

export default function EventAcaraTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<EventAcara>[] = [
    { key: "judul", header: "Judul", className: "min-w-[200px]" },
    { key: "kode_pesanan", header: "Pesanan", className: "w-[140px]", render: (e) => e.kode_pesanan ?? "-" },
    { key: "tanggal_mulai", header: "Mulai", className: "w-[140px]" },
    { key: "tanggal_selesai", header: "Selesai", className: "w-[140px]" },
    { key: "status", header: "Status", className: "w-[120px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <EventAcaraRowActions data={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <EventAcaraTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari event..." />
      </div>
      <DataTable data={data} columns={columns} queryKeys={{ page: "page", perPage: "perPage", search: "q", sort: "sort", order: "order" }} />
      <DataTablePagination page={page} perPage={perPage} total={total} queryKeys={{ page: "page", perPage: "perPage" }} />
    </div>
  );
}
