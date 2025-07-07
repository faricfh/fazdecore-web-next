import { useState } from "react";
import { GaleriErrorsMessage } from "../types";

export default function useGaleriForm() {
  const [gambar, setGambar] = useState<File | null>(null);
  const [errors, setErrors] = useState<GaleriErrorsMessage>({});

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setGambar(file);
    }
  };

  return { gambar, setGambar, errors, setErrors, handleFileChange };
}
