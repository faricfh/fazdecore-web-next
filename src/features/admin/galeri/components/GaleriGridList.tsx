"use client";

import Image from "next/image";
import { useState } from "react";
import useFetchGaleri from "../hooks/useFetchGaleri";
import useDeleteGaleri from "../hooks/useDeleteGaleri";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Trash2 } from "lucide-react";
import DataTablePagination from "@/components/data-table/DataTablePagination";

export default function GaleriGridList() {
  const [perPage] = useState(12);
  const { listGaleri, totalPages, currentPage, isError, isLoading, refetch } =
    useFetchGaleri(1, perPage);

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
          <Card key={galeri.id} className="relative overflow-hidden">
            <CardContent className="p-0">
              <div className="relative w-full h-40">
                <Image
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  src={galeri.url_gambar!}
                  alt={`Gallery Image ${index + 1}`}
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute top-2 right-2">
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  aria-label="Hapus gambar"
                  onClick={() => handleDelete(galeri.id!)}
                >
                  <Trash2 />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-4">
        <DataTablePagination
          page={currentPage}
          perPage={perPage}
          total={totalPages}
          queryKeys={{ page: "page", perPage: "perPage" }}
        />
      </div>
    </>
  );
}
