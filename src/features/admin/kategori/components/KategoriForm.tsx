"use client";

import ComponentCard from "@/components/common/ComponentCard";
import FileInput from "@/components/form/input/FileInput";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ROUTES } from "@/constants/routes";
import useKategoriForm from "../hooks/useKategoriForm";
import useSaveKategori from "../hooks/useSaveKategori";
import { FormEvent } from "react";
import { Kategori } from "@/types/kategori";

interface KategoriFormProps {
  kategori?: Kategori;
}

export default function KategoriForm({ kategori }: KategoriFormProps) {
  const { errors, setErrors, gambar, handleFileChange } = useKategoriForm();
  const { mutate: processSave, isPending } = useSaveKategori(setErrors);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    if (kategori?.id != null && kategori?.id != undefined) {
      formData.append("id", kategori?.id.toString());
    }

    if (gambar) {
      formData.append("gambar", gambar);
    }

    processSave(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <ComponentCard title="Form Kategori">
        <div>
          <Label>Gambar</Label>
          <FileInput onChange={handleFileChange} className="custom-class" />
          {errors.gambar && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.gambar}
            </p>
          )}
        </div>
        <div>
          <Label>Nama</Label>
          <Input
            name="nama"
            type="text"
            placeholder="Masukan nama kategori"
            defaultValue={kategori?.nama ?? ""}
            error={Boolean(errors.nama)}
          />
          {errors.nama && (
            <p className="text-theme-xs text-error-500 mt-1.5">{errors.nama}</p>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1">
          <Button
            type="submit"
            size="sm"
            variant="primary"
            disabled={isPending}
          >
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
          <Button
            href={ROUTES.ADMIN.KATEGORI}
            type="submit"
            size="sm"
            variant="outline"
            disabled={isPending}
          >
            Kembali
          </Button>
        </div>
      </ComponentCard>
    </form>
  );
}
