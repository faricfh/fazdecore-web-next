"use client";

import ComponentCard from "@/components/common/ComponentCard";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { Pengaturan } from "@/types/pengaturan";
import { FormEvent, useState } from "react";
import { pengaturanSchema } from "../../galeri/validations/pengaturanSchema";
import useSavePengaturan from "../hooks/useSavePengaturan";
import { mapZodErrors } from "@/utils/zodErrorHelper";

interface PengaturanProps {
  pengaturan?: Pengaturan;
}

export default function PengaturanForm({ pengaturan }: PengaturanProps) {
  const [errors, setErrors] = useState<
    Partial<Record<keyof Pengaturan, string>>
  >({});

  const { mutate: processSave, isPending } = useSavePengaturan(setErrors);

  const [heroContent, setHeroContent] = useState(
    pengaturan?.hero_content ?? ""
  );
  const [deskripsi, setDeskripsi] = useState(pengaturan?.deskripsi ?? "");
  const [alamat, setAlamat] = useState(pengaturan?.alamat ?? "");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const data = Object.fromEntries(formData.entries());
    const result = pengaturanSchema.safeParse(data);

    if (!result.success) {
      const zodErrors = mapZodErrors<Pengaturan>(result.error);
      setErrors(zodErrors);
      return;
    }

    setErrors({});
    processSave(formData);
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
              error={Boolean(errors.no_whatsapp)}
            />
            {errors.no_whatsapp && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.no_whatsapp}
              </p>
            )}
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
              error={Boolean(errors.hero_text)}
            />
            {errors.hero_text && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.hero_text}
              </p>
            )}
          </div>
          <div>
            <Label>Hero Konten</Label>
            <TextArea
              name="hero_content"
              placeholder="Masukkan konten hero"
              rows={3}
              value={heroContent}
              onChange={(val) => setHeroContent(val)}
              error={Boolean(errors.hero_content)}
            />
            {errors.hero_content && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.hero_content}
              </p>
            )}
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
              error={Boolean(errors.deskripsi)}
            />
            {errors.deskripsi && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.deskripsi}
              </p>
            )}
          </div>
          <div>
            <Label>Alamat</Label>
            <TextArea
              name="alamat"
              placeholder="Masukkan alamat"
              rows={3}
              value={alamat}
              onChange={(val) => setAlamat(val)}
              error={Boolean(errors.alamat)}
            />
            {errors.alamat && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.alamat}
              </p>
            )}
          </div>
          <div>
            <Label>Email</Label>
            <Input
              name="email"
              type="email"
              placeholder="Masukkan email"
              defaultValue={pengaturan?.email ?? ""}
              error={Boolean(errors.email)}
            />
            {errors.email && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.email}
              </p>
            )}
          </div>
          <div>
            <Label>Telepon</Label>
            <Input
              name="telepon"
              type="text"
              placeholder="Masukkan nomor telepon"
              defaultValue={pengaturan?.telepon ?? ""}
              error={Boolean(errors.telepon)}
            />
            {errors.telepon && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.telepon}
              </p>
            )}
          </div>
          <div>
            <Label>Facebook</Label>
            <Input
              name="facebook"
              type="text"
              placeholder="Link Facebook"
              defaultValue={pengaturan?.facebook ?? ""}
              error={Boolean(errors.facebook)}
            />
            {errors.facebook && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.facebook}
              </p>
            )}
          </div>
          <div>
            <Label>Instagram</Label>
            <Input
              name="instagram"
              type="text"
              placeholder="Link Instagram"
              defaultValue={pengaturan?.instagram ?? ""}
              error={Boolean(errors.instagram)}
            />
            {errors.instagram && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.instagram}
              </p>
            )}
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
