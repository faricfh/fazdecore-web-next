"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertKomentar } from "@/features/admin/komentar/hooks/useUpsertKomentar";
import { useRouter } from "next/navigation";
import type { Komentar } from "@/types/komentar";
import { Textarea } from "@/components/ui/Textarea";

type KomentarFormValues = {
  root?: string;
  id?: number | null;
  nama?: string | null;
  email?: string | null;
  isi?: string | null;
};

type Props = {
  data?: Komentar | null;
  onClosed?: () => void;
};

export default function KomentarDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<KomentarFormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      nama: data?.nama ?? "",
      email: data?.email ?? "",
      isi: data?.isi ?? "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (data?.id) {
      form.setValue("id", data.id);
    }
  }, [data?.id, form]);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const isEdit = Boolean(data?.id);
  const successMessage = isEdit ? "Komentar berhasil diperbarui" : "Komentar berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui komentar" : "Gagal menyimpan komentar";

  const { mutateAsync, isPending } = useUpsertKomentar(form, {
    onSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: KomentarFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    if (values.nama) formData.append("nama", values.nama);
    if (values.email) formData.append("email", values.email);
    if (values.isi) formData.append("isi", values.isi);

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
                <Input {...field} value={field.value ?? ""} placeholder="Nama pengirim" />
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
          name="isi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Isi Komentar</FormLabel>
              <FormControl>
                <Textarea {...field} value={field.value ?? ""} placeholder="Isi komentar" />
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
            {isPending ? "Menyimpan..." : data?.id ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}