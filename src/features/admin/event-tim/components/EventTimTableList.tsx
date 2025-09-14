"use client";

import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import { SimpleColumn } from "@/components/data-table/types";
import { EventTim } from "@/types/eventTim";
import EventTimRowActions from "./EventTimRowActions";
import EventTimTableSearch from "./EventTimTableSearch";

type Props = { data: EventTim[]; page: number; perPage: number; total: number };

export default function EventTimTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<EventTim>[] = [
    { key: "id_event_acara", header: "ID Event", className: "w-[120px]" },
    { key: "nama_user", header: "User", className: "min-w-[160px]" },
    { key: "peran", header: "Peran", className: "w-[160px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <EventTimRowActions data={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <EventTimTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari anggota tim..." />
      </div>
      <DataTable data={data} columns={columns} queryKeys={{ page: "page", perPage: "perPage", search: "q", sort: "sort", order: "order" }} />
      <DataTablePagination page={page} perPage={perPage} total={total} queryKeys={{ page: "page", perPage: "perPage" }} />
    </div>
  );
}

