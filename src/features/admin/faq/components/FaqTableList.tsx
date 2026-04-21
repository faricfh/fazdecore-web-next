"use client";

import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { Faq } from "@features/admin/faq/types";
import FaqTableSearch from "./FaqTableSearch";
import FaqRowActions from "./FaqRowActions";

type Props = {
  data: Faq[];
  page: number;
  perPage: number;
  total: number;
};

export default function FaqTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Faq>[] = [
    {
      key: "urutan",
      header: "Urutan",
      sortable: true,
      className: "w-[80px] text-center",
    },
    {
      key: "pertanyaan",
      header: "Pertanyaan",
      sortable: true,
      className: "min-w-[200px]",
    },
    {
      key: "jawaban",
      header: "Jawaban",
      className: "min-w-[250px]",
      render: (f) => (
        <span className="whitespace-normal break-words">{f.jawaban ?? "-"}</span>
      ),
    },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (f) => (
        <div className="flex justify-center">
          <FaqRowActions faq={f} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <FaqTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari pertanyaan..." />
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
