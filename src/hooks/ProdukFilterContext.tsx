"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  FormEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";

export interface ProdukFilter {
  nama: string;
  id_kategori: number | null;
  harga_min: number | null;
  harga_max: number | null;
}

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
  if (!context)
    throw new Error(
      "useProdukFilter must be used within a ProdukFilterProvider"
    );
  return context;
}

export function ProdukFilterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filter, setFilter] = useState<ProdukFilter>(() => {
    const getParam = (key: string) => searchParams.get(key);

    return {
      nama: getParam("nama") ?? "",
      id_kategori: Number(getParam("id_kategori")) || null,
      harga_min: Number(getParam("harga_min")) || null,
      harga_max: Number(getParam("harga_max")) || null,
    };
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const params = new URLSearchParams();

    const updatedFilter: ProdukFilter = {
      nama: "",
      id_kategori: null,
      harga_min: null,
      harga_max: null,
    };

    for (const [key, value] of formData.entries()) {
      const strValue = value.toString().trim();

      if (!strValue) continue;
      params.set(key, strValue);

      switch (key) {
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

    setFilter(updatedFilter);
    router.push(`/dekorasi?${params.toString()}`);
  };

  return (
    <ProdukFilterContext.Provider value={{ filter, setFilter, handleSubmit }}>
      {children}
    </ProdukFilterContext.Provider>
  );
}