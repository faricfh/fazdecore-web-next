"use client";

import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import { SimpleColumn } from "@/components/data-table/types";
import { Pelanggan } from "@/types/pelanggan";
import PelangganRowActions from "./PelangganRowActions";
import PelangganTableSearch from "./PelangganTableSearch";

type Props = {
  data: Pelanggan[];
  page: number;
  perPage: number;
  total: number;
};

export default function PelangganTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Pelanggan>[] = [
    { key: "nama", header: "Nama", sortable: true, className: "min-w-[200px]" },
    { key: "email", header: "Email", className: "min-w-[200px]" },
    { key: "telepon", header: "Telepon", className: "w-[160px]" },
    { key: "alamat_text", header: "Alamat", className: "min-w-[260px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <PelangganRowActions pelanggan={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <PelangganTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari nama/email pelanggan..." />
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

