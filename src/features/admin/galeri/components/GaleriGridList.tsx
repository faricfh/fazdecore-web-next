"use client";

import Image from "next/image";
import { useState } from "react";
import { TrashBinIcon } from "@/icons";
import useFetchGaleri from "../hooks/useFetchGaleri";
import Pagination from "@/components/ui/table-lama/Pagination";
import useDeleteGaleri from "../hooks/useDeleteGaleri";

export default function GaleriGridList() {
  const [page, setPage] = useState(1);
  const [perPage] = useState(12);
  const { listGaleri, totalPages, currentPage, isError, isLoading, refetch } =
    useFetchGaleri(page, perPage);

  const { mutate: processDelete } = useDeleteGaleri(refetch);

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus data ini?"
    );
    if (confirmed) {
      processDelete(id);
    }
  };

  if (isError) {
    return (
      <div className="text-red-500">Terjadi kesalahan saat memuat data</div>
    );
  }

  if (isLoading) {
    return <p className="text-gray-500 italic">Memuat gambar...</p>;
  }

  if (!listGaleri.length) {
    return <p className="text-gray-500">Belum ada gambar.</p>;
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {listGaleri.map((galeri, index) => (
          <div
            key={galeri.id}
            className="relative group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
          >
            <Image
              width={400}
              height={400}
              src={galeri.url_gambar!}
              alt={`Gallery Image ${index + 1}`}
              className="w-full h-40 object-cover transform transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <button
              onClick={() => handleDelete(galeri.id!)}
              className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition"
            >
              <TrashBinIcon />
            </button>
          </div>
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(newPage) => setPage(newPage)}
      />
    </>
  );
}
