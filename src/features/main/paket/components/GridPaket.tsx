"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import PaketService from "@features/admin/paket/api/paket.service";
import { Pagination } from "@/features/main/dekorasi/components/Pagination";
import PaketCard from "./PaketCard";
import PaketCardSkeleton from "./PaketCardSkeleton";
import type { Paket } from "@features/admin/paket/types";

const ITEMS_PER_PAGE = 6;

export default function GridPaket() {
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["list-paket", currentPage],
    queryFn: () =>
      PaketService.getListPaket({
        is_active: 1,
        sort: "urutan",
        page: currentPage,
        perPage: ITEMS_PER_PAGE,
      }),
  });

  const listPaket = data?.data ?? [];
  const totalItems = data?.meta?.total ?? 0;

  if (isError) {
    return <p className="text-center text-[#7f6f5c]">Terjadi kesalahan.</p>;
  }

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array(ITEMS_PER_PAGE)
          .fill(null)
          .map((_, i) => (
            <PaketCardSkeleton key={i} />
          ))}
      </div>
    );
  }

  if (listPaket.length === 0) {
    return (
      <div className="rounded-2xl border border-[#e8dece] bg-white py-20 text-center">
        <p className="text-[#a08060]">Belum ada paket tersedia saat ini.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listPaket.map((paket: Paket, index: number) => (
          <PaketCard key={paket.id ?? index} paket={paket} index={index} />
        ))}
      </div>

      <Pagination
        totalItems={totalItems}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  );
}
