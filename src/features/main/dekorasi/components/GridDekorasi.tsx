"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Produk } from "@/types/produk";
import ProdukService from "@features/admin/produk/api/produk.service";
import { Pagination } from "@/features/main/dekorasi/components/Pagination";
import ProdukItem from "@/components/common/ProdukItem";
import ProdukItemSkeleton from "@/components/common/ProdukItemSkeleton";
import { useProdukFilter } from "../hooks/useProdukFilter";

export default function GridDekorasi() {
  const { filter } = useProdukFilter();

  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "list-produk",
      currentPage,
      filter.nama,
      filter.kategori,
      filter.harga_min,
      filter.harga_max,
    ],
    queryFn: async () => {
      const result = await ProdukService.getListProduk({
        perPage: itemsPerPage,
        page: currentPage,
        nama: filter.nama,
        kategori: filter.kategori,
        harga_min: filter.harga_min,
        harga_max: filter.harga_max,
      });
      return result;
    },
  });

  const handleChangePage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const listProduk = data?.data ?? [];
  const totalItems = data?.meta?.total ?? 0;

  if (isError) {
    return <p className="text-center text-white">Terjadi kesalahan.</p>;
  }

  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {Array(itemsPerPage)
            .fill(null)
            .map((_, index) => (
              <ProdukItemSkeleton key={index} />
            ))}
        </div>
      ) : listProduk.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {listProduk.map((produk: Produk, index: number) => (
              <ProdukItem key={index} produk={produk} />
            ))}
          </div>

          <Pagination
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={handleChangePage}
          />
        </>
      ) : (
        <p className="text-center text-white">Data tidak ditemukan.</p>
      )}
    </>
  );
}
