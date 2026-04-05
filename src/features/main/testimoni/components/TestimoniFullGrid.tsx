"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TestimoniService from "@/features/admin/testimoni/api/testimoni.service";
import TestimoniCardSkeleton from "./TestimoniCardSkeleton";
import TestimoniCard from "./TestimoniCard";
import { EmptyState, ErrorState } from "@/components/public-ui/StateDisplay";
import { Pagination } from "@/components/public-ui/Pagination";

export default function TestimoniFullGrid() {

  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["list-testimoni-publik", currentPage],
    queryFn: () =>
      TestimoniService.getListTestimoni({
        is_published: 1,
        sort: "-created_at",
        page: currentPage,
        perPage: ITEMS_PER_PAGE,
      }),
  });

  const listTestimoni = data?.data ?? [];
  const totalItems = data?.meta?.total ?? 0;

  if (isLoading) {
    return (
      <div className="fd-tp-grid">
        {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
          <TestimoniCardSkeleton key={i} variant="tp" />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <ErrorState
        message="Terjadi kesalahan saat memuat testimoni."
        onRetry={() => window.location.reload()}
      />
    )
  }

  if (listTestimoni.length === 0) {
    return (
      <EmptyState
        title="Belum Ada Testimoni"
        message="Belum ada testimoni tersedia saat ini."
      />
    );
  }

  return (
    <>
      <div className="fd-tp-grid">
        {listTestimoni.map(item => <TestimoniCard variant="tp" key={item.id} item={item} />)}
      </div>

      <Pagination
        totalItems={totalItems}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  )
}
