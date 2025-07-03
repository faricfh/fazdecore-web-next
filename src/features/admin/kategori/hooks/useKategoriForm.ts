import { useState } from "react";
import { KategoriErrorsMessage } from "../types";

export default function useKategoriForm() {
  const [gambar, setGambar] = useState<File | null>(null);
  const [errors, setErrors] = useState<KategoriErrorsMessage>({});
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setGambar(file);
    }
  };

  return { gambar, setGambar, errors, setErrors, handleFileChange };
}
