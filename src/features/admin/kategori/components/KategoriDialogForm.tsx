"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertKategori } from "@features/admin/kategori/hooks/useUpsertKategori";
import type { Kategori } from "@/types/kategori";
import { useRouter } from "next/navigation";

interface CategoryFormValues {
  id?: number | null;
  nama: string;
  slug?: string | null;
  deskripsi?: string | null;
}

export default function KategoriDialogForm({ kategori, onClosed }: { kategori?: Kategori | null; onClosed?: () => void }) {
  const router = useRouter();
  const form = useForm<CategoryFormValues>({
    defaultValues: {
      id: kategori?.id ?? null,
      nama: kategori?.nama ?? "",
      slug: kategori?.slug ?? "",
      deskripsi: kategori?.deskripsi ?? "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (kategori?.id) {
      form.setValue("id", kategori.id);
    }
  }, [kategori?.id, form]);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const isEdit = Boolean(kategori?.id);
  const successMessage = isEdit ? "Kategori berhasil diperbarui" : "Kategori berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui kategori" : "Gagal menyimpan kategori";

  const { mutateAsync, isPending } = useUpsertKategori(form, {
    onSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: CategoryFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    if (values.slug) formData.append("slug", values.slug);
    if (values.deskripsi) formData.append("deskripsi", values.deskripsi);

    try {
      await mutateAsync(formData);
    } catch {}
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="nama"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Masukkan nama kategori" />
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
              <FormLabel>Slug (opsional)</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="contoh-kategori" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="deskripsi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="Deskripsi singkat" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
          <Button type="button" variant="outline" onClick={onClosed} disabled={isPending} className="w-full sm:w-auto">
            Batal
          </Button>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? "Menyimpan..." : kategori?.id ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}