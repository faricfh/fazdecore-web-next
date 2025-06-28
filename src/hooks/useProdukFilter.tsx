"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  FormEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProdukFilter } from "@/types/produk";

interface ProdukFilterContextType {
  filter: ProdukFilter;
  setFilter: (f: ProdukFilter) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const ProdukFilterContext = createContext<ProdukFilterContextType | undefined>(
  undefined
);

export function useProdukFilter() {
  const context = useContext(ProdukFilterContext);
  if (!context) {
    throw new Error(
      "useProdukFilter must be used within a ProdukFilterProvider"
    );
  }
  return context;
}

export function ProdukFilterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const allowedKeys = [
    "nama",
    "id_kategori",
    "harga_min",
    "harga_max",
  ] as const;
  type AllowedKey = (typeof allowedKeys)[number];

  const initialFilter: ProdukFilter = {
    nama: searchParams.get("nama") ?? "",
    id_kategori: Number(searchParams.get("id_kategori")) || null,
    harga_min: Number(searchParams.get("harga_min")) || null,
    harga_max: Number(searchParams.get("harga_max")) || null,
  };

  const [filter, setFilter] = useState<ProdukFilter>(initialFilter);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    const updatedFilter: Record<AllowedKey, string | number | null> = {
      nama: "",
      id_kategori: null,
      harga_min: null,
      harga_max: null,
    };

    for (const [key, value] of formData.entries()) {
      if (!allowedKeys.includes(key as AllowedKey)) continue;

      const strValue = value.toString().trim();
      if (!strValue) continue;

      params.set(key, strValue);

      switch (key as AllowedKey) {
        case "nama":
          updatedFilter.nama = strValue;
          break;
        case "id_kategori":
          updatedFilter.id_kategori = Number(strValue) || null;
          break;
        case "harga_min":
          updatedFilter.harga_min = Number(strValue) || null;
          break;
        case "harga_max":
          updatedFilter.harga_max = Number(strValue) || null;
          break;
      }
    }

    setFilter(updatedFilter as ProdukFilter);
    router.push(`/dekorasi?${params.toString()}`);
  };

  return (
    <ProdukFilterContext.Provider value={{ filter, setFilter, handleSubmit }}>
      {children}
    </ProdukFilterContext.Provider>
  );
}
