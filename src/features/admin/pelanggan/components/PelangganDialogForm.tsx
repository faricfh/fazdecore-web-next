"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertPelanggan } from "@features/admin/pelanggan/hooks/useUpsertPelanggan";
import { useRouter } from "next/navigation";
import type { Pelanggan } from "@/types/pelanggan";
import { Textarea } from "@/components/ui/Textarea";

type PelangganFormValues = {
  root?: string;
  id?: number | null;
  nama: string;
  email?: string | null;
  telepon?: string | null;
  alamat_text?: string | null;
  catatan?: string | null;
};

type Props = {
  pelanggan?: Pelanggan | null;
  onClosed?: () => void;
};

export default function PelangganDialogForm({ pelanggan, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<PelangganFormValues>({
    defaultValues: {
      root: "",
      id: pelanggan?.id ?? null,
      nama: pelanggan?.nama ?? "",
      email: pelanggan?.email ?? "",
      telepon: pelanggan?.telepon ?? "",
      alamat_text: pelanggan?.alamat_text ?? "",
      catatan: pelanggan?.catatan ?? "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (pelanggan?.id) {
      form.setValue("id", pelanggan.id);
    }
  }, [pelanggan?.id, form]);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const isEdit = Boolean(pelanggan?.id);
  const successMessage = isEdit ? "Pelanggan berhasil diperbarui" : "Pelanggan berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui pelanggan" : "Gagal menyimpan pelanggan";

  const { mutateAsync, isPending } = useUpsertPelanggan(form, {
    onSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: PelangganFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    if (values.email) formData.append("email", values.email);
    if (values.telepon) formData.append("telepon", values.telepon);
    if (values.alamat_text) formData.append("alamat_text", values.alamat_text);
    if (values.catatan) formData.append("catatan", values.catatan);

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
                <Input {...field} placeholder="Masukkan nama pelanggan" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} value={field.value ?? ""} placeholder="nama@contoh.com" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="telepon"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Telepon</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="08xxxxxxxxxx" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="alamat_text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Alamat</FormLabel>
              <FormControl>
                <Textarea {...field} value={field.value ?? ""} placeholder="Alamat lengkap" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="catatan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan</FormLabel>
              <FormControl>
                <Textarea {...field} value={field.value ?? ""} placeholder="Catatan tambahan" />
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
            {isPending ? "Menyimpan..." : pelanggan?.id ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}