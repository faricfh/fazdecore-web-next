"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Pagination from "@/components/ui/table/Pagination";
import { useState } from "react";
import useFetchKategori from "../hooks/useFetchKategori";
import { EyeIcon, PencilIcon, TrashBinIcon } from "@/icons";
import Link from "next/link";
import Image from "next/image";
import useDeleteKategori from "../hooks/useDeleteKategori";

export default function KategoriTableList() {
  const [page, setPage] = useState(1);
  const { listKategori, totalPages, currentPage, isLoading, isError, refetch } =
    useFetchKategori(page);
  const { mutate: handleDelete } = useDeleteKategori(refetch);

  if (isError) {
    return (
      <div className="p-4 text-red-500">Terjadi kesalahan saat memuat data</div>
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
                  className="px-5 py-3 w-[120px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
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
                  Jumlah Produk
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 w-[140px] text-start text-gray-500 font-medium text-theme-xs dark:text-gray-400"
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
              ) : listKategori.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-6 text-theme-sm text-gray-500 dark:text-gray-400"
                  >
                    Tidak ada data kategori.
                  </TableCell>
                </TableRow>
              ) : (
                listKategori.map((kategori) => (
                  <TableRow key={kategori.id}>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {kategori.url_gambar ? (
                        <div className="w-[80px] h-[80px] overflow-hidden rounded bg-gray-100">
                          <Image
                            src={kategori.url_gambar}
                            alt={kategori.nama!}
                            width={80}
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
                      {kategori.nama}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      <Link href={`/admin/produk?id_kategori=${kategori.id}`}>
                        {kategori.jumlah_produk}
                      </Link>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Link href={`/admin/kategori/update?id=${kategori.id}`}>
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
                              handleDelete(kategori.id!);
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
