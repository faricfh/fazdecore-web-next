"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TestimoniService from "@features/admin/testimoni/api/testimoni.service";
import { Pagination } from "@/features/main/dekorasi/components/Pagination";
import TestimoniCard from "./TestimoniCard";
import TestimoniCardSkeleton from "./TestimoniCardSkeleton";
import type { Testimoni } from "@features/admin/testimoni/types";

const ITEMS_PER_PAGE = 12;

export default function TestimoniGrid() {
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

  if (isError) {
    return <p className="text-center text-[#7f6f5c]">Terjadi kesalahan saat memuat testimoni.</p>;
  }

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array(ITEMS_PER_PAGE)
          .fill(null)
          .map((_, i) => (
            <TestimoniCardSkeleton key={i} />
          ))}
      </div>
    );
  }

  if (listTestimoni.length === 0) {
    return (
      <div className="rounded-2xl border border-[#e8dece] bg-white py-20 text-center">
        <p className="text-[#a08060]">Belum ada testimoni tersedia saat ini.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listTestimoni.map((item: Testimoni, index: number) => (
          <TestimoniCard key={item.id ?? index} item={item} index={index % 6} />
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
