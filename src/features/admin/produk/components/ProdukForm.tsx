"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import Combobox, { ComboOption } from "@/components/form/Combobox";
import { Button } from "@/components/ui/Button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import InputNominal from "@/components/form/InputNominal";
import KategoriService from "@/features/admin/kategori/api/kategori.service";
import { useUpsertProduk } from "@/features/admin/produk/hooks/useUpsertProduk";
import type { Produk } from "@/types/produk";

const DEFAULT_REDIRECT = "/admin/produk";

type ProdukFormValues = {
  root?: string;
  id?: number | null;
  nama: string;
  harga: number | string;
  id_kategori: string;
  deskripsi: string;
  gambar?: File | null;
};

type Props = {
  produk?: Produk | null;
  redirectPath?: string;
  onCancel?: () => void;
};

export default function ProdukForm({ produk, redirectPath = DEFAULT_REDIRECT, onCancel }: Props) {
  const router = useRouter();
  const form = useForm<ProdukFormValues>({
    defaultValues: {
      root: "",
      id: produk?.id ?? null,
      nama: produk?.nama ?? "",
      harga: produk?.harga ?? "",
      id_kategori: produk?.id_kategori ? String(produk.id_kategori) : "",
      deskripsi: produk?.deskripsi ?? "",
      gambar: null,
    },
    mode: "onSubmit",
  });

  const { data: kategoriList = [] } = useQuery({
    queryKey: ["admin-all-kategori"],
    queryFn: () => KategoriService.getAllKategori(),
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (produk?.id) {
      form.setValue("id", produk.id);
    }
  }, [produk?.id, form]);

  const handleSuccess = () => {
    router.push(redirectPath);
    router.refresh();
  };

  const isEdit = Boolean(produk?.id);
  const successMessage = isEdit ? "Produk berhasil diperbarui" : "Produk berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui produk" : "Gagal menyimpan produk";

  const { mutateAsync, isPending } = useUpsertProduk(form, {
    onSuccess: handleSuccess,
    successMessage,
    errorMessage,
  });

  const kategoriItems = useMemo<ComboOption[]>(
    () => kategoriList.map((k) => ({ value: String(k.id ?? ""), label: k.nama ?? "" })),
    [kategoriList]
  );

  const onSubmit = async (values: ProdukFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    formData.append("harga", String(values.harga ?? ""));
    formData.append("id_kategori", values.id_kategori ?? "");
    formData.append("deskripsi", values.deskripsi ?? "");
    if (values.gambar instanceof File) {
      formData.append("gambar", values.gambar);
    }

    try {
      await mutateAsync(formData);
    } catch {}
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
      return;
    }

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

        <FormField
          control={form.control}
          name="nama"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Masukkan nama produk" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="harga"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Harga</FormLabel>
              <InputNominal
                value={field.value}
                onChange={(raw: string) => field.onChange(raw)}
                placeholder="Masukkan harga"
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="id_kategori"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Kategori</FormLabel>
              <FormControl>
                <Combobox
                  value={field.value || null}
                  onChange={(val) => field.onChange(String(val ?? ""))}
                  options={kategoriItems}
                  placeholder="Pilih Kategori"
                />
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
                <Textarea {...field} placeholder="Masukkan deskripsi" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gambar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gambar</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    field.onChange(file);
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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