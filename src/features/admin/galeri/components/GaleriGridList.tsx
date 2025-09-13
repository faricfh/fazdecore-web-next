"use client";

import Image from "next/image";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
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
    return <p className="text-gray-500">Belum ada gambar.</p>;
  }

  return (
    <>
      <div className="border rounded-lg p-4 sm:p-6 bg-background">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {data.map((galeri, index) => (
            <Card key={galeri.id} className="relative overflow-hidden p-0">
              <CardContent className="p-0">
                <div className="relative w-full bg-muted">
                  <Image
                    width={500}
                    height={500}
                    src={galeri.url_gambar!}
                    alt={`Galeri ${index + 1}`}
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
                    onClick={() => onAskDelete(galeri.id)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </CardContent>
            </Card>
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
