"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Trash2 } from "lucide-react";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import type { Galeri } from "@/types/galeri";
import DeleteGaleriDialog from "./DeleteGaleriDialog";

type Props = {
  data: Galeri[];
  page: number;
  perPage: number;
  total: number;
};

export default function GaleriGridList({ data, page, perPage, total }: Props) {
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const onAskDelete = (id?: number | null) => {
    if (!id) return;
    setSelectedId(id);
    setOpenDelete(true);
  };

  if (!data.length) {
    return <p className="text-muted-foreground text-sm">Belum ada gambar.</p>;
  }

  return (
    <>
      <div className="border rounded-lg p-4 sm:p-6 bg-background">
        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-3 sm:gap-4">
          {data.map((galeri, index) => (
            <div key={galeri.id} className="relative group break-inside-avoid mb-3 sm:mb-4 rounded-lg overflow-hidden">
              <Image
                width={600}
                height={800}
                src={galeri.url_gambar!}
                alt={`Galeri ${index + 1}`}
                className="w-full h-auto block"
                style={{ height: "auto" }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200" />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Button
                  type="button"
                  size="icon"
                  variant="destructive"
                  aria-label="Hapus gambar"
                  onClick={() => onAskDelete(galeri.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <DataTablePagination
          page={page}
          perPage={perPage}
          total={total}
          queryKeys={{ page: "page", perPage: "perPage" }}
        />
      </div>

      <DeleteGaleriDialog id={selectedId ?? undefined} open={openDelete} onOpenChange={setOpenDelete} />
    </>
  );
}
