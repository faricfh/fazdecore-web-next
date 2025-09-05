"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table-lama";
import { EyeIcon, PencilIcon, TrashBinIcon } from "@/icons";
import { formatRupiah } from "@/utils/currency";
import Image from "next/image";
import Link from "next/link";
import useFetchProduk from "../hooks/useFetchProduk";
import useDeleteProduk from "../hooks/useDeleteProduk";
import Pagination from "@/components/ui/table-lama/Pagination";
import { useState } from "react";

export default function ProdukTableList() {
  const [page, setPage] = useState(1);
  const { listProduk, totalPages, currentPage, isLoading, isError, refetch } =
    useFetchProduk(page);
  const { mutate: handleDelete } = useDeleteProduk(refetch);

  if (isError) {
    return (
      <div className="text-red-500">
        Terjadi kesalahan saat memuat data.
      </div>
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
                  className="px-5 py-3 w-[100px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Gambar
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 min-w-[200px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Nama
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 w-[150px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Harga
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 w-[150px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
                >
                  Kategori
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
              ) : listProduk.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-6 text-theme-sm text-gray-500 dark:text-gray-400"
                  >
                    Tidak ada data produk.
                  </TableCell>
                </TableRow>
              ) : (
                listProduk.map((produk) => (
                  <TableRow key={produk.id}>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {produk.url_gambar ? (
                        <div className="w-[60px] h-[80px] overflow-hidden rounded bg-gray-100">
                          <Image
                            src={produk.url_gambar}
                            alt={produk.nama!}
                            width={60}
                            height={80}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">
                          Tidak ada gambar
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {produk.nama}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {formatRupiah(produk.harga || 0)}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {produk.nama_kategori ?? "-"}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Link href={`/admin/produk/update?id=${produk.id}`}>
                          <div className="w-8 h-8 flex items-center justify-center bg-success-400 hover:bg-success-400/80 text-white rounded-sm duration-300">
                            <PencilIcon />
                          </div>
                        </Link>
                        <Link href={`/dekorasi/${produk.slug}`} target="_blank">
                          <div className="w-8 h-8 flex items-center justify-center bg-brand-400 hover:bg-brand-400/80 text-white rounded-sm duration-300">
                            <EyeIcon />
                          </div>
                        </Link>
                        <div
                          onClick={() => {
                            const confirmDelete = window.confirm(
                              "Apakah Anda yakin ingin menghapus data ini?"
                            );
                            if (confirmDelete) {
                              handleDelete(produk.id!);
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
