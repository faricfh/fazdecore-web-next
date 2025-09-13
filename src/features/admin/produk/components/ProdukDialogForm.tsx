"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { useQuery } from "@tanstack/react-query";
import { useUpsertProduk } from "@features/admin/produk/hooks/useUpsertProduk";
import { useRouter } from "next/navigation";
import type { Produk } from "@/types/produk";
import { Textarea } from "@/components/ui/Textarea";
import KategoriService from "../../kategori/api/kategori.service";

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
  onClosed?: () => void;
};

export default function ProdukDialogForm({ produk, onClosed }: Props) {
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

  const { data: kategoriList = [], isLoading: kategoriLoading } = useQuery({
    queryKey: ["admin-all-kategori"],
    queryFn: () => KategoriService.getAllKategori(),
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (produk?.id) {
      form.setValue("id", produk.id);
    }
  }, [produk?.id, form]);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const { mutateAsync, isPending } = useUpsertProduk(form, { onSuccess });

  const kategoriItems = useMemo(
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
              <FormControl>
                <Input type="number" {...field} placeholder="Masukkan harga" />
              </FormControl>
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
                <Select value={field.value} onValueChange={field.onChange} disabled={kategoriLoading}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {kategoriItems.map((k) => (
                      <SelectItem key={k.value} value={k.value}>
                        {k.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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

        <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
          <Button type="button" variant="outline" onClick={onClosed} disabled={isPending} className="w-full sm:w-auto">
            Batal
          </Button>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? "Menyimpan..." : produk?.id ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
