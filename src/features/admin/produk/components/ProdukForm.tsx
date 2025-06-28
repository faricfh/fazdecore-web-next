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
import { FormEvent, useState } from "react";
interface ProdukFormProps {
  listKategori: Kategori[];
}

export default function ProdukForm({ listKategori }: ProdukFormProps) {
  const [message, setMessage] = useState("");
  const [idKategori, setIdKategori] = useState("");
  const [gambar, setGambar] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setGambar(file);
    } else {
      setGambar(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    if (gambar) {
      formData.append("gambar", gambar);
    }

    console.log(...formData);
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
          <Input name="nama" type="text" placeholder="Masukan nama produk" />
        </div>
        <div>
          <Label>Harga</Label>
          <Input
            name="harga"
            type="number"
            placeholder="Masukan harga produk"
          />
        </div>
        <div>
          <Label>Kategori</Label>
          <div className="relative">
            <Select
              options={options}
              placeholder="Pilih Kategori"
              onChange={(selectedOption) => setIdKategori(selectedOption)}
              className="dark:bg-dark-900"
            />
            <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
          <Input name="id_kategori" type="hidden" value={idKategori}></Input>
        </div>
        <div>
          <Label>Deskripsi</Label>
          <TextArea
            name="deskripsi"
            value={message}
            onChange={(value) => setMessage(value)}
            rows={6}
            placeholder="Masukan deskripsi produk"
          />
        </div>
        <div>
          <Label>Gambar</Label>
          <FileInput onChange={handleFileChange} className="custom-class" />
        </div>
        <div className="flex items-center gap-3 mt-1">
          <Button type="submit" size="sm" variant="primary">
            Simpan
          </Button>
          <Button
            href={ROUTES.ADMIN.PRODUK}
            type="submit"
            size="sm"
            variant="outline"
          >
            Batal
          </Button>
        </div>
      </ComponentCard>
    </form>
  );
}
