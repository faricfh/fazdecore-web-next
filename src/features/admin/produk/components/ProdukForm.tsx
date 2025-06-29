"use client";

import ComponentCard from "@/components/common/ComponentCard";
import FileInput from "@/components/form/input/FileInput";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import Button from "@/components/ui/button/Button";
import { ROUTES } from "@/constants/routes";
import { ChevronDownIcon } from "@/icons";
import { Kategori } from "@/types/kategori";
import { FormEvent } from "react";
import useSaveProduk from "../hooks/useSaveProduk";
import { Produk } from "@/types/produk";
import useProdukForm from "../hooks/useProdukForm";
interface ProdukFormProps {
  listKategori: Kategori[];
  produk?: Produk;
}

export default function ProdukForm({ listKategori, produk }: ProdukFormProps) {
  const {
    errors,
    setErrors,
    gambar,
    handleFileChange,
    idKategori,
    setIdKategori,
    message,
    setMessage,
  } = useProdukForm(produk);

  const { mutate: procesSave, isPending } = useSaveProduk(setErrors);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.append("id_kategori", idKategori || "");

    if (produk?.id != null && produk?.id != undefined) {
      formData.append("id", produk?.id.toString());
    }

    if (gambar) {
      formData.append("gambar", gambar);
    }

    procesSave(formData);
  };

  const options = listKategori.map((kategori) => ({
    value: String(kategori.id ?? ""),
    label: kategori.nama ?? "",
  }));

  return (
    <form onSubmit={handleSubmit}>
      <ComponentCard title="Form Produk">
        <div>
          <Label>Nama</Label>
          <Input
            name="nama"
            type="text"
            placeholder="Masukan nama produk"
            defaultValue={produk?.nama ?? ""}
            error={Boolean(errors.nama)}
          />
          {errors.nama && (
            <p className="text-theme-xs text-error-500 mt-1.5">{errors.nama}</p>
          )}
        </div>
        <div>
          <Label>Harga</Label>
          <Input
            name="harga"
            type="number"
            defaultValue={produk?.harga ?? ""}
            placeholder="Masukan harga produk"
            error={Boolean(errors.harga)}
          />
          {errors.harga && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.harga}
            </p>
          )}
        </div>
        <div>
          <Label>Kategori</Label>
          <div className="relative">
            <Select
              options={options}
              placeholder="Pilih Kategori"
              onChange={(selectedOption) => setIdKategori(selectedOption)}
              className="dark:bg-dark-900"
              error={Boolean(errors.id_kategori)}
              defaultValue={produk?.id_kategori?.toString()}
            />
            <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
          {errors.id_kategori && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.id_kategori}
            </p>
          )}
        </div>
        <div>
          <Label>Deskripsi</Label>
          <TextArea
            name="deskripsi"
            value={message}
            onChange={(value) => setMessage(value)}
            rows={6}
            placeholder="Masukan deskripsi produk"
            error={Boolean(errors.deskripsi)}
          />
          {errors.deskripsi && (
            <p className="text-theme-xs text-error-500 mt-1.5">
              {errors.deskripsi}
            </p>
          )}
        </div>
        <div>
          <Label>Gambar</Label>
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
          >
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
          <Button
            href={ROUTES.ADMIN.PRODUK}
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
