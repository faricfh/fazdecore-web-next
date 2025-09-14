"use client";

import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import { SimpleColumn } from "@/components/data-table/types";
import { Permintaan } from "@/types/permintaan";
import PermintaanTableSearch from "./PermintaanTableSearch";
import PermintaanRowActions from "./PermintaanRowActions";

type Props = {
  data: Permintaan[];
  page: number;
  perPage: number;
  total: number;
};

export default function PermintaanTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Permintaan>[] = [
    { key: "id", header: "ID", className: "w-[80px]" },
    { key: "nama_pelanggan", header: "Pelanggan", className: "min-w-[180px]" },
    { key: "channel", header: "Channel", className: "w-[140px]" },
    { key: "sumber", header: "Sumber", className: "w-[140px]" },
    { key: "tanggal_event", header: "Tanggal Event", className: "w-[160px]" },
    { key: "status", header: "Status", className: "w-[120px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <PermintaanRowActions data={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <PermintaanTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari permintaan..." />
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
