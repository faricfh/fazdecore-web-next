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
    <form onSubmit={handleSubmit} className="section-shell mb-8 p-5 md:p-6">
      <h2 className="mb-4 text-2xl font-semibold text-[#4f3d24]">Filter Dekorasi</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="nama" className="text-sm text-[#7d6f5c]">
            Nama Dekorasi
          </label>
          <input
            name="nama"
            type="text"
            id="nama"
            defaultValue={filter.nama}
            placeholder="Masukkan nama dekorasi"
            className="input-clean mt-1"
          />
        </div>

        <div>
          <label htmlFor="kategori" className="text-sm text-[#7d6f5c]">
            Kategori
          </label>
          <select name="kategori" id="kategori" defaultValue={filter.kategori!} className="input-clean mt-1">
            <option value="">Semua Kategori</option>
            {listKategori?.map((kategori, index) => (
              <option key={index} value={kategori.slug!}>
                {kategori.nama}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="harga" className="text-sm text-[#7d6f5c]">
            Harga (Rp)
          </label>
          <div className="mt-1 flex gap-3">
            <InputRupiah
              name="harga_min"
              placeholder="Minimal"
              defaultValue={filter.harga_min!}
              className="input-clean"
            />
            <InputRupiah
              name="harga_max"
              placeholder="Maksimal"
              defaultValue={filter.harga_max!}
              className="input-clean"
            />
          </div>
        </div>
      </div>

      <button type="submit" className="btn-gold mt-5 w-full sm:w-auto">
        Terapkan Filter
      </button>
    </form>
  );
}
