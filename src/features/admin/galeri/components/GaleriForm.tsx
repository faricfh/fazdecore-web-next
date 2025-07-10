"use client";

import { FormEvent, useRef } from "react";
import Button from "@/components/ui/button/Button";
import ComponentCard from "@/components/common/ComponentCard";
import FileInput from "@/components/form/input/FileInput";
import useGaleriForm from "../hooks/useGaleriForm";
import useSaveGaleri from "../hooks/useSaveGaleri";

export default function GaleriForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const { errors, setErrors, gambar, setGambar, handleFileChange } =
    useGaleriForm();

  const { mutate: processSave, isPending } = useSaveGaleri(setErrors, {
    onSuccessCallback: () => {
      formRef.current?.reset();
      setGambar(null);
      setErrors({})
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    if (gambar) {
      formData.append("gambar", gambar);
    }

    processSave(formData);
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <ComponentCard title="Unggah Gambar">
        <div>
          <FileInput onChange={handleFileChange} className="custom-class" />
          {errors.gambar && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.gambar}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1">
          <Button
            type="submit"
            size="sm"
            variant="primary"
            disabled={isPending}
            fullWidth
          >
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
        </div>
      </ComponentCard>
    </form>
  );
}
