"use client";

import { Kategori } from "@/types/kategori";
import { ProdukFilter } from "@/types/produk";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

interface FilterDekorasiProps {
  listKategori: Kategori[];
}

export default function FilterDekorasi({ listKategori }: FilterDekorasiProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filter] = useState<ProdukFilter>(() => {
    const getParam = (key: string) => searchParams.get(key);

    return {
      nama: getParam("nama") ?? "",
      id_kategori: Number(getParam("id_kategori")) || null,
      harga_min: Number(getParam("harga_min")) || null,
      harga_max: Number(getParam("harga_max")) || null,
    };
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const params = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      if (value) params.set(key, value.toString());
    }

    router.push(`/dekorasi?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-dark-gray-200 p-6 rounded-lg shadow-md mb-8"
    >
      <h2 className="text-xl text-white mb-4">Filter Dekorasi</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="nama" className="text-gray-300">
            Nama Dekorasi
          </label>
          <input
            name="nama"
            type="text"
            id="nama"
            defaultValue={filter.nama}
            placeholder="Masukkan nama dekorasi"
            className="w-full p-2 mt-1 bg-dark-gray-300 rounded-lg text-white border border-dark-gray-400 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div>
          <label htmlFor="id_kategori" className="text-gray-300">
            Kategori
          </label>
          <select
            name="id_kategori"
            id="id_kategori"
            defaultValue={filter.id_kategori!}
            className="w-full p-2 mt-1 bg-dark-gray-300 rounded-lg text-white border border-dark-gray-400 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          >
            <option value="">Semua Kategori</option>
            {listKategori &&
              listKategori.map((kategori, index) => {
                return (
                  <option key={index} value={kategori.id!}>
                    {kategori.nama}
                  </option>
                );
              })}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="harga" className="text-gray-300">
            Harga (Rp)
          </label>
          <div className="flex justify-between gap-4 mt-1">
            <input
              name="harga_min"
              type="number"
              id="harga"
              defaultValue={filter.harga_min!}
              placeholder="Minimal"
              className="w-full p-2 bg-dark-gray-300 rounded-lg text-white border border-dark-gray-400 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
            <input
              name="harga_max"
              type="number"
              defaultValue={filter.harga_max!}
              placeholder="Maksimal"
              className="w-full p-2 bg-dark-gray-300 rounded-lg text-white border border-dark-gray-400 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-gold text-white py-2 rounded-lg font-bold hover:bg-gold/80 transition duration-300 cursor-pointer"
      >
        Terapkan Filter
      </button>
    </form>
  );
}
