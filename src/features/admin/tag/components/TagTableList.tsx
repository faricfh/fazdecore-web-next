"use client";

import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { Tag } from "@features/admin/tag/types";
import TagTableSearch from "./TagTableSearch";
import TagRowActions from "./TagRowActions";

type Props = {
  data: Tag[];
  page: number;
  perPage: number;
  total: number;
};

export default function TagTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Tag>[] = [
    { key: "nama", header: "Nama", sortable: true, className: "min-w-[150px]" },
    { key: "slug", header: "Slug", className: "min-w-[150px]", render: (t) => <span className="text-muted-foreground">{t.slug ?? "-"}</span> },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (t) => (
        <div className="flex justify-center">
          <TagRowActions tag={t} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <TagTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari nama tag..." />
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
