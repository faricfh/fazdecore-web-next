"use client";

import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import { SimpleColumn } from "@/components/data-table/types";
import { Komentar } from "@/types/komentar";
import KomentarRowActions from "./KomentarRowActions";
import KomentarTableSearch from "./KomentarTableSearch";

type Props = { data: Komentar[]; page: number; perPage: number; total: number };

export default function KomentarTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Komentar>[] = [
    { key: "nama", header: "Nama", className: "min-w-[160px]" },
    { key: "email", header: "Email", className: "min-w-[200px]" },
    { key: "isi", header: "Isi", className: "min-w-[240px]" },
    { key: "status", header: "Status", className: "w-[120px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <KomentarRowActions data={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <KomentarTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari komentar..." />
      </div>
      <DataTable data={data} columns={columns} queryKeys={{ page: "page", perPage: "perPage", search: "q", sort: "sort", order: "order" }} />
      <DataTablePagination page={page} perPage={perPage} total={total} queryKeys={{ page: "page", perPage: "perPage" }} />
    </div>
  );
}

