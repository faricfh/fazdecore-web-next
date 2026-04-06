"use client";

import { useState } from "react";
import PaketCard from "./PaketCard"
import PaketCardSkeleton from "./PaketCardSkeleton"
import { useQuery } from "@tanstack/react-query";
import PaketService from "@/features/admin/paket/api/paket.service";
import { EmptyState, ErrorState } from "@/components/public-ui/StateDisplay";
import { Pagination } from "@/components/public-ui/Pagination";

export default function PaketGrid() {

  const ITEMS_PER_PAGE = 6;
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

  if (isLoading) {
    return (
      <div className="fd-section">
        <div className="fd-paket-grid">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
            <PaketCardSkeleton key={i} light />
          ))}
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="fd-section">
        <ErrorState
          message="Terjadi kesalahan saat memuat paket."
          onRetry={() => window.location.reload()}
        />
      </div>
    )
  }

  if (listPaket.length === 0) {
      return (
        <div className="fd-section">
          <EmptyState
            title="Belum Ada Paket"
            message="Belum ada paket tersedia saat ini."
          />
        </div>
      )
    }

  return (
    <section className="fd-section">
      <div className="fd-paket-grid">
        {listPaket.map(item => <PaketCard key={item.id} item={item} />)}
      </div>

      <Pagination
        totalItems={totalItems}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      <p className="fd-paket-grid__note">
        Semua paket dapat dikustomisasi · Harga menyesuaikan kebutuhan venue · Konsultasi gratis
      </p>
    </section>
  )
}
