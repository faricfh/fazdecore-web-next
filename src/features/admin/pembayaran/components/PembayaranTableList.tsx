"use client";

import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import { SimpleColumn } from "@/components/data-table/types";
import { Pembayaran } from "@/types/pembayaran";
import PembayaranRowActions from "./PembayaranRowActions";
import PesananTableSearch from "@/features/admin/pesanan/components/PesananTableSearch";

type Props = { data: Pembayaran[]; page: number; perPage: number; total: number };

export default function PembayaranTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Pembayaran>[] = [
    { key: "kode_pesanan", header: "Kode Pesanan", className: "min-w-[140px]" },
    { key: "metode", header: "Metode", className: "w-[140px]" },
    { key: "jumlah", header: "Jumlah", className: "w-[120px]" },
    { key: "tanggal_bayar", header: "Tanggal", className: "w-[140px]" },
    { key: "status", header: "Status", className: "w-[120px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (p) => (
        <div className="flex justify-center">
          <PembayaranRowActions data={p} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <PesananTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari pembayaran..." />
      </div>
      <DataTable data={data} columns={columns} queryKeys={{ page: "page", perPage: "perPage", search: "q", sort: "sort", order: "order" }} />
      <DataTablePagination page={page} perPage={perPage} total={total} queryKeys={{ page: "page", perPage: "perPage" }} />
    </div>
  );
}

