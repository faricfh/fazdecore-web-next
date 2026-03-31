"use client";

import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { User } from "@/types/user";
import UserTableSearch from "./UserTableSearch";
import UserRowActions from "./UserRowActions";

type Props = {
  data: User[];
  page: number;
  perPage: number;
  total: number;
};

export default function UserTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<User>[] = [
    { key: "nama", header: "Nama", sortable: true, className: "min-w-[200px]" },
    { key: "username", header: "Username", sortable: true, className: "min-w-[200px]" },
    {
      key: "id_user_role",
      header: "Role",
      className: "w-[150px]",
      render: (u) => {
        const roles: Record<string, string> = { "1": "Admin", "2": "Customer" };
        return roles[u.id_user_role ?? ""] ?? "-";
      },
    },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[80px] text-center",
      render: (u) => (
        <div className="flex justify-center">
          <UserRowActions user={u} />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <UserTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari nama user..." />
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
