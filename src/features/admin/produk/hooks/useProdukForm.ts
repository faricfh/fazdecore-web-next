import { Produk } from "@/types/produk";
import { useState } from "react";
import { ProdukErrorsMessage } from "../types";

export default function useProdukForm(produk?: Produk) {
  const [deskripsi, setDesksipsi] = useState(produk?.deskripsi ?? "");
  const [idKategori, setIdKategori] = useState(produk?.id_kategori?.toString());
  const [gambar, setGambar] = useState<File | null>(null);
  const [errors, setErrors] = useState<ProdukErrorsMessage>({});
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setGambar(file);
    }
  };

  return {
    deskripsi,
    setDesksipsi,
    idKategori,
    setIdKategori,
    gambar,
    setGambar,
    errors,
    setErrors,
    handleFileChange,
  };
}
