"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table-lama";
import Pagination from "@/components/ui/table-lama/Pagination";
import { useState } from "react";
import useFetchUser from "../hooks/useFetchUser";
import { LockIcon, PencilIcon, TrashBinIcon } from "@/icons";
import Link from "next/link";
import useDeleteUser from "../hooks/useDeleteUser";

export default function UserTableList() {
  const [page, setPage] = useState(1);
  const { listUser, totalPages, currentPage, isLoading, isError, refetch } =
    useFetchUser(page);
  const { mutate: handleDelete } = useDeleteUser(refetch);

  if (isError) {
    return (
      <div className="text-red-500">Terjadi kesalahan saat memuat data</div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-[1102px]"></div>
          <Table>
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 w-[300px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Nama
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 min-w-[200px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Username
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 w-[150px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Role
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 w-[180px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Aksi
                </TableCell>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-6 text-theme-sm text-gray-500 dark:text-gray-400"
                  >
                    Memuat data...
                  </TableCell>
                </TableRow>
              ) : listUser.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-6 text-theme-sm text-gray-500 dark:text-gray-400"
                  >
                    Tidak ada data user.
                  </TableCell>
                </TableRow>
              ) : (
                listUser.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {user.nama}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {user.username}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      Admin
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Link href={`/admin/user/set-password?id=${user.id}`}>
                          <div className="w-8 h-8 flex items-center justify-center bg-warning-400 hover:bg-warning-400/80 text-white rounded-sm duration-300">
                            <LockIcon />
                          </div>
                        </Link>
                        <Link href={`/admin/user/update?id=${user.id}`}>
                          <div className="w-8 h-8 flex items-center justify-center bg-success-400 hover:bg-success-400/80 text-white rounded-sm duration-300">
                            <PencilIcon />
                          </div>
                        </Link>
                        <div
                          onClick={() => {
                            const confirmDelete = window.confirm(
                              "Apakah Anda yakin ingin menghapus data ini?"
                            );
                            if (confirmDelete) {
                              handleDelete(user.id!);
                            }
                          }}
                          className="w-8 h-8 flex items-center justify-center bg-error-400 hover:bg-error-400/80 text-white rounded-sm duration-300 cursor-pointer"
                        >
                          <TrashBinIcon />
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-800">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(newPage) => setPage(newPage)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
