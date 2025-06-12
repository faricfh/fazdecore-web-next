"use client";

import { useCallback, useEffect, useState } from "react";
import { Pagination } from "../ui/Pagination";
import { Produk } from "@/types/produk";
import ProdukItem from "./ProdukItem";
import ProdukService from "@/services/ProdukService";
import ProdukItemSkeleton from "./ProdukItemSkeleton";
import { useProdukFilter } from "@/hooks/ProdukFilterContext";

export default function GridDekorasi() {
  const { filter } = useProdukFilter();

  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage] = useState(12);
  const [listProduk, setListProduk] = useState<Produk[]>();

  const handleChangePage = (pageNumber: number) => {
    console.log(pageNumber);
  };

  const getListProduk = useCallback(async () => {
    setLoading(true);
    try {
      const { data, meta } = await ProdukService.getListProduk({
        perPage: itemsPerPage,
        page: currentPage,
        nama: filter.nama,
        id_kategori: filter.id_kategori,
        harga_min: filter.harga_min,
        harga_max: filter.harga_max,
      });
      setListProduk(data);
      setTotalItems(meta!.total!);
      setCurrentPage(meta!.current_page!);
    } catch (error) {
      console.log("error", error);
      setListProduk([]);
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    itemsPerPage,
    filter.nama,
    filter.id_kategori,
    filter.harga_min,
    filter.harga_max,
  ]);

  useEffect(() => {
    getListProduk();
  }, [getListProduk]);

  return (
    <>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array(8)
            .fill(null)
            .map((_, index) => (
              <ProdukItemSkeleton key={index} />
            ))}
        </div>
      ) : listProduk && listProduk.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {listProduk.map((produk, index) => (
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
