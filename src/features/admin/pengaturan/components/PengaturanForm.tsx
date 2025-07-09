"use client";

import ComponentCard from "@/components/common/ComponentCard";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { Pengaturan } from "@/types/pengaturan";
import { FormEvent, useState } from "react";

interface PengaturanProps {
  pengaturan?: Pengaturan;
}

export default function PengaturanForm({ pengaturan }: PengaturanProps) {
  const isPending = false;
  const [heroContent, setHeroContent] = useState(
    pengaturan?.hero_content ?? ""
  );
  const [deskripsi, setDeskripsi] = useState(pengaturan?.deskripsi ?? "");
  const [alamat, setAlamat] = useState(pengaturan?.alamat ?? "");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Bagian Umum */}
      <ComponentCard title="Bagian Umum">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <Label>No WhatsApp</Label>
            <Input
              name="no_whatsapp"
              type="text"
              placeholder="Masukkan nomor WhatsApp"
              defaultValue={pengaturan?.no_whatsapp ?? ""}
            />
          </div>
        </div>
      </ComponentCard>

      {/* Bagian Hero */}
      <ComponentCard title="Bagian Hero">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <Label>Hero Text</Label>
            <Input
              name="hero_text"
              type="text"
              placeholder="Masukkan teks hero"
              defaultValue={pengaturan?.hero_text ?? ""}
            />
          </div>
          <div>
            <Label>Hero Konten</Label>
            <TextArea
              name="hero_content"
              placeholder="Masukkan konten hero"
              rows={3}
              value={heroContent}
              onChange={(val) => setHeroContent(val)}
            />
          </div>
        </div>
      </ComponentCard>

      {/* Bagian Footer */}
      <ComponentCard title="Bagian Footer">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <Label>Deskripsi</Label>
            <TextArea
              name="deskripsi"
              placeholder="Masukkan deskripsi"
              rows={3}
              value={deskripsi}
              onChange={(val) => setDeskripsi(val)}
            />
          </div>
          <div>
            <Label>Alamat</Label>
            <TextArea
              name="alamat"
              placeholder="Masukkan alamat"
              rows={3}
              value={alamat}
              onChange={(val) => setAlamat(val)}
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              name="email"
              type="email"
              placeholder="Masukkan email"
              defaultValue={pengaturan?.email ?? ""}
            />
          </div>
          <div>
            <Label>Telepon</Label>
            <Input
              name="telepon"
              type="text"
              placeholder="Masukkan nomor telepon"
              defaultValue={pengaturan?.telepon ?? ""}
            />
          </div>
          <div>
            <Label>Facebook</Label>
            <Input
              name="facebook"
              type="text"
              placeholder="Link Facebook"
              defaultValue={pengaturan?.facebook ?? ""}
            />
          </div>
          <div>
            <Label>Instagram</Label>
            <Input
              name="instagram"
              type="text"
              placeholder="Link Instagram"
              defaultValue={pengaturan?.instagram ?? ""}
            />
          </div>
        </div>
      </ComponentCard>

      {/* Tombol Submit */}
      <div className="flex justify-end">
        <Button
          type="submit"
          size="sm"
          variant="primary"
          disabled={isPending}
          className="w-full sm:w-36"
        >
          {isPending ? "Menyimpan..." : "Simpan"}
        </Button>
      </div>
    </form>
  );
}
