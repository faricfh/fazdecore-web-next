"use client";

import InputRupiah from "@/components/form/InputRupiah";
import { Kategori } from "@/types/kategori";
import { useProdukFilter } from "../hooks/useProdukFilter";

interface FilterDekorasiProps {
  listKategori: Kategori[];
}

export default function FilterDekorasi({ listKategori }: FilterDekorasiProps) {
  const { filter, handleSubmit } = useProdukFilter();

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel p-6 rounded-xl mb-8 border border-white/10"
    >
      <h2 className="text-xl text-white mb-4">
        <span className="heading-gradient">Filter</span> Dekorasi
      </h2>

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
            className="w-full p-2 mt-1 bg-dark-gray-300 rounded-lg text-white border border-white/10 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div>
          <label htmlFor="kategori" className="text-gray-300">
            Kategori
          </label>
          <select
            name="kategori"
            id="kategori"
            defaultValue={filter.kategori!}
            className="w-full p-2 mt-1 bg-dark-gray-300 rounded-lg text-white border border-white/10 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          >
            <option value="">Semua Kategori</option>
            {listKategori &&
              listKategori.map((kategori, index) => {
                return (
                  <option key={index} value={kategori.slug!}>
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
            <InputRupiah
              name="harga_min"
              placeholder="Minimal"
              defaultValue={filter.harga_min!}
              className="w-full p-2 bg-dark-gray-300 rounded-lg text-white border border-white/10 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
            <InputRupiah
              name="harga_max"
              placeholder="Maksimal"
              defaultValue={filter.harga_max!}
              className="w-full p-2 bg-dark-gray-300 rounded-lg text-white border border-white/10 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-gold text-white py-2 rounded-full font-bold hover:bg-gold/80 transition duration-300 cursor-pointer shadow-[var(--shadow-elevated)]"
      >
        Terapkan Filter
      </button>
    </form>
  );
}
