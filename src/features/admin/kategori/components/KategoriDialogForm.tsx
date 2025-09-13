"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertKategori } from "@features/admin/kategori/hooks/useUpsertKategori";
import { useRouter } from "next/navigation";
import type { Kategori } from "@/types/kategori";

type KategoriFormValues = {
  root?: string;
  id?: number | null;
  nama: string;
  gambar?: File | null;
};

type Props = {
  kategori?: Kategori | null;
  onClosed?: () => void;
};

export default function KategoriDialogForm({ kategori, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<KategoriFormValues>({
    defaultValues: {
      root: "",
      id: kategori?.id ?? null,
      nama: kategori?.nama ?? "",
      gambar: null,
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

  const { mutateAsync, isPending } = useUpsertKategori(form, { onSuccess });

  const onSubmit = async (values: KategoriFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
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
                <Input {...field} placeholder="Masukkan nama kategori" />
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
            {isPending ? "Menyimpan..." : kategori?.id ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

