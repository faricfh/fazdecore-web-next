"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import Image from "next/image";
import { useUpsertTestimoni } from "@features/admin/testimoni/hooks/useUpsertTestimoni";
import type { Testimoni } from "@features/admin/testimoni/types";

const DEFAULT_REDIRECT = "/admin/testimoni";

type TestimoniFormValues = {
  root?: string;
  id?: number | null;
  nama_klien: string;
  foto_klien?: File | null;
  rating: string;
  pesan: string;
  acara?: string | null;
  tanggal_acara?: string | null;
  is_featured: boolean;
  is_published: boolean;
};

type Props = {
  testimoni?: Testimoni | null;
  redirectPath?: string;
  onCancel?: () => void;
};

const RATING_OPTIONS = ["1", "2", "3", "4", "5"];

export default function TestimoniForm({ testimoni, redirectPath = DEFAULT_REDIRECT, onCancel }: Props) {
  const router = useRouter();
  const form = useForm<TestimoniFormValues>({
    defaultValues: {
      root: "",
      id: testimoni?.id ?? null,
      nama_klien: testimoni?.nama_klien ?? "",
      foto_klien: null,
      rating: testimoni?.rating != null ? String(testimoni.rating) : "",
      pesan: testimoni?.pesan ?? "",
      acara: testimoni?.acara ?? "",
      tanggal_acara: testimoni?.tanggal_acara ?? "",
      is_featured: testimoni?.is_featured ?? false,
      is_published: testimoni?.is_published ?? false,
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (testimoni?.id) form.setValue("id", testimoni.id);
  }, [testimoni?.id, form]);

  const isEdit = Boolean(testimoni?.id);

  const { mutateAsync, isPending } = useUpsertTestimoni(form, {
    onSuccess: () => {
      router.push(redirectPath);
      router.refresh();
    },
    successMessage: isEdit ? "Testimoni berhasil diperbarui" : "Testimoni berhasil disimpan",
    errorMessage: isEdit ? "Gagal memperbarui testimoni" : "Gagal menyimpan testimoni",
  });

  const onSubmit = async (values: TestimoniFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama_klien", values.nama_klien);
    if (values.foto_klien instanceof File) formData.append("foto_klien", values.foto_klien);
    formData.append("rating", values.rating);
    formData.append("pesan", values.pesan);
    if (values.acara) formData.append("acara", values.acara);
    if (values.tanggal_acara) formData.append("tanggal_acara", values.tanggal_acara);
    formData.append("is_featured", values.is_featured ? "1" : "0");
    formData.append("is_published", values.is_published ? "1" : "0");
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
            name="nama_klien"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Klien <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Masukkan nama klien" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rating <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Pilih rating (1-5)" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {RATING_OPTIONS.map((r) => (
                      <SelectItem key={r} value={r}>
                        {"⭐".repeat(Number(r))} ({r})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="pesan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pesan / Testimoni <span className="text-destructive">*</span></FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="Isi testimoni klien" rows={4} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="acara"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jenis Acara <span className="text-muted-foreground text-xs">(opsional)</span></FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} placeholder="Pernikahan, Ulang Tahun, dll." />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tanggal_acara"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tanggal Acara <span className="text-muted-foreground text-xs">(opsional)</span></FormLabel>
                <FormControl>
                  <Input type="date" {...field} value={field.value ?? ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="foto_klien"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Foto Klien <span className="text-muted-foreground text-xs">(opsional)</span></FormLabel>
              {isEdit && testimoni?.url_foto_klien && !field.value && (
                <div className="w-[80px] h-[80px] overflow-hidden rounded-full border bg-gray-100 mb-1">
                  <Image
                    src={testimoni.url_foto_klien}
                    alt={testimoni.nama_klien ?? "foto"}
                    width={80}
                    height={80}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="is_published"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center gap-3 rounded-lg border p-4">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <div>
                  <FormLabel className="text-base cursor-pointer">Publikasikan</FormLabel>
                  <p className="text-sm text-muted-foreground">Testimoni akan tampil di halaman publik</p>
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
                  <p className="text-sm text-muted-foreground">Muncul di section testimoni halaman utama</p>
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
