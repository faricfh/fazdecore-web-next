"use client";

import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { Jadwal, JadwalStatus } from "@features/admin/jadwal/types";
import { formatDateIndo } from "@/utils/formatDateIndo";
import JadwalRowActions from "./JadwalRowActions";

type Props = {
  data: Jadwal[];
  page: number;
  perPage: number;
  total: number;
};

const STATUS_STYLE: Record<JadwalStatus, { label: string; className: string }> = {
  tersedia: { label: "Tersedia", className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
  terpesan: { label: "Terpesan", className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200" },
  blokir: { label: "Blokir", className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" },
};

export default function JadwalTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Jadwal>[] = [
    {
      key: "tanggal",
      header: "Tanggal",
      sortable: true,
      className: "min-w-[160px]",
      render: (j) => (j.tanggal ? formatDateIndo(j.tanggal) : "-"),
    },
    {
      key: "status",
      header: "Status",
      className: "w-[130px]",
      render: (j) => {
        const s = j.status as JadwalStatus | undefined;
        if (!s) return "-";
        const style = STATUS_STYLE[s];
        return (
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${style.className}`}>
            {style.label}
          </span>
        );
      },
    },
    {
      key: "catatan",
      header: "Catatan",
      className: "min-w-[200px]",
      render: (j) => <span className="text-muted-foreground">{j.catatan ?? "-"}</span>,
    },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (j) => (
        <div className="flex justify-center">
          <JadwalRowActions jadwal={j} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <DataTable
        data={data}
        columns={columns}
        queryKeys={{ page: "page", perPage: "perPage", sort: "sort", order: "order" }}
      />
      <DataTablePagination page={page} perPage={perPage} total={total} queryKeys={{ page: "page", perPage: "perPage" }} />
    </div>
  );
}
