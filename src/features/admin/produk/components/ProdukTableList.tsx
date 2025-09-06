"use client";

import Image from "next/image";
import Link from "next/link";
import { formatRupiah } from "@/utils/currency";
import { SimpleColumn } from "@/components/data-table/types";
import DataTable from "@/components/data-table/DataTable";
import { Produk } from "@/types/produk";
import DeleteProdukButton from "./DeleteProdukButton";
import DataTablePagination from "@/components/data-table/DataTablePagination";
import ProdukTableSearch from "./ProdukTableSearch";
import CreateProdukDialogButton from "./CreateProdukDialogButton";
import EditProdukDialogButton from "./EditProdukDialogButton";

type Props = {
  data: Produk[];
  page: number;
  perPage: number;
  total: number;
};

export default function ProdukTableList({ data, page, perPage, total }: Props) {
  const columns: SimpleColumn<Produk>[] = [
    {
      key: "url_gambar",
      header: "Gambar",
      className: "w-[100px]",
      render: (produk) =>
        produk.url_gambar ? (
          <div className="w-[60px] h-[80px] overflow-hidden rounded bg-gray-100">
            <Image
              src={produk.url_gambar}
              alt={produk.nama ?? "gambar"}
              width={60}
              height={80}
              className="object-cover w-full h-full"
            />
          </div>
        ) : (
          <span className="text-gray-400 italic">Tidak ada gambar</span>
        ),
    },
    { key: "nama", header: "Nama", sortable: true, className: "min-w-[200px]" },
    {
      key: "harga",
      header: "Harga",
      sortable: true,
      className: "w-[150px]",
      render: (p) => formatRupiah(p.harga || 0),
    },
    { key: "nama_kategori", header: "Kategori", className: "w-[150px]" },
    {
      key: "aksi",
      header: "Aksi",
      className: "w-[200px]",
      render: (p) => (
        <div className="flex items-center gap-2">
          {p ? <EditProdukDialogButton produk={p} /> : null}
          <Link href={`/dekorasi/${p.slug}`} target="_blank">
            <span className="underline">Lihat</span>
          </Link>
          {p.id ? <DeleteProdukButton id={p.id} /> : null}
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2">
        <ProdukTableSearch queryKeys={{ page: "page", search: "q" }} placeholder="Cari nama produk..." />
        <CreateProdukDialogButton />
      </div>

      <DataTable
        data={data}
        columns={columns}
        queryKeys={{ page: "page", perPage: "perPage", search: "q", sort: "sort", order: "order" }}
      />

      <DataTablePagination
        page={page}
        perPage={perPage}
        total={total}
        queryKeys={{ page: "page", perPage: "perPage" }}
      />
    </div>

  );
}
