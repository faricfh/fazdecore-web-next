"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import InputNominal from "@/components/form/InputNominal";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import Image from "next/image";
import { useUpsertPaket } from "@features/admin/paket/hooks/useUpsertPaket";
import type { Paket } from "@features/admin/paket/types";

const DEFAULT_REDIRECT = "/admin/paket";

type PaketFormValues = {
  root?: string;
  id?: number | null;
  nama: string;
  slug?: string | null;
  deskripsi?: string | null;
  harga_min?: string | null;
  harga_max?: string | null;
  gambar?: File | null;
  is_featured: boolean;
  is_active: boolean;
  urutan?: string | null;
};

type Props = {
  paket?: Paket | null;
  redirectPath?: string;
  onCancel?: () => void;
};

export default function PaketForm({ paket, redirectPath = DEFAULT_REDIRECT, onCancel }: Props) {
  const router = useRouter();
  const form = useForm<PaketFormValues>({
    defaultValues: {
      root: "",
      id: paket?.id ?? null,
      nama: paket?.nama ?? "",
      slug: paket?.slug ?? "",
      deskripsi: paket?.deskripsi ?? "",
      harga_min: paket?.harga_min != null ? String(paket.harga_min) : "",
      harga_max: paket?.harga_max != null ? String(paket.harga_max) : "",
      gambar: null,
      is_featured: paket?.is_featured ?? false,
      is_active: paket?.is_active ?? true,
      urutan: paket?.urutan != null ? String(paket.urutan) : "0",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (paket?.id) form.setValue("id", paket.id);
  }, [paket?.id, form]);

  const isEdit = Boolean(paket?.id);

  const { mutateAsync, isPending } = useUpsertPaket(form, {
    onSuccess: () => {
      router.push(redirectPath);
      router.refresh();
    },
    successMessage: isEdit ? "Paket berhasil diperbarui" : "Paket berhasil disimpan",
    errorMessage: isEdit ? "Gagal memperbarui paket" : "Gagal menyimpan paket",
  });

  const onSubmit = async (values: PaketFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    if (values.slug) formData.append("slug", values.slug);
    if (values.deskripsi) formData.append("deskripsi", values.deskripsi);
    if (values.harga_min) formData.append("harga_min", values.harga_min);
    if (values.harga_max) formData.append("harga_max", values.harga_max);
    if (values.gambar instanceof File) formData.append("gambar", values.gambar);
    formData.append("is_featured", values.is_featured ? "1" : "0");
    formData.append("is_active", values.is_active ? "1" : "0");
    if (values.urutan) formData.append("urutan", values.urutan);
    try {
      await mutateAsync(formData);
    } catch {}
  };

  const handleCancel = () => {
    if (onCancel) { onCancel(); return; }
    router.push(redirectPath);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {form.formState.errors.root ? (
          <FormField
            control={form.control}
            name="root"
            render={() => (
              <FormItem>
                <FormMessage />
              </FormItem>
            )}
          />
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="nama"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Masukkan nama paket" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Slug <span className="text-muted-foreground text-xs">(opsional, auto-generate)</span></FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} placeholder="paket-basic" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="deskripsi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi</FormLabel>
              <FormControl>
                <Textarea {...field} value={field.value ?? ""} placeholder="Deskripsi paket dekorasi" rows={4} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="harga_min"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Harga Minimum</FormLabel>
                <InputNominal
                  value={field.value ?? ""}
                  onChange={(raw: string) => field.onChange(raw)}
                  placeholder="1.500.000"
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="harga_max"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Harga Maksimum</FormLabel>
                <InputNominal
                  value={field.value ?? ""}
                  onChange={(raw: string) => field.onChange(raw)}
                  placeholder="2.500.000"
                />
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="gambar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gambar</FormLabel>
              {isEdit && paket?.url_gambar && !field.value && (
                <div className="w-[100px] h-[100px] overflow-hidden rounded border bg-gray-100 mb-1">
                  <Image
                    src={paket.url_gambar}
                    alt={paket.nama ?? "gambar"}
                    width={100}
                    height={100}
                    className="object-cover w-full h-full"
                  />
                </div>
              )}
              <FormControl>
                <Input
                  type="file"
                  accept="image/jpeg,image/png,image/jpg"
                  onChange={(e) => field.onChange(e.target.files?.[0] ?? null)}
                />
              </FormControl>
              <p className="text-xs text-muted-foreground">jpeg/png/jpg, maks 2MB</p>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="urutan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Urutan Tampil</FormLabel>
                <FormControl>
                  <Input type="number" min={0} {...field} value={field.value ?? ""} placeholder="0" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="is_active"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center gap-3 rounded-lg border p-4">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <div>
                  <FormLabel className="text-base cursor-pointer">Aktif</FormLabel>
                  <p className="text-sm text-muted-foreground">Paket akan tampil di halaman publik</p>
                </div>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="is_featured"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center gap-3 rounded-lg border p-4">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <div>
                  <FormLabel className="text-base cursor-pointer">Tampilkan di Beranda</FormLabel>
                  <p className="text-sm text-muted-foreground">Muncul di section paket halaman utama</p>
                </div>
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-start">
          <Button type="button" variant="outline" onClick={handleCancel} disabled={isPending} className="w-full sm:w-auto">
            Kembali
          </Button>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
