"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useRouter } from "next/navigation";
import { Komentar } from "@/types/komentar";
import { useUpsertKomentar } from "@/features/admin/komentar/hooks/useUpsertKomentar";

type FormValues = {
  root?: string;
  id?: number | null;
  nama?: string | null;
  email?: string | null;
  isi?: string | null;
  status?: string | null;
};

type Props = { data?: Komentar | null; onClosed?: () => void };

export default function KomentarDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      nama: data?.nama ?? "",
      email: data?.email ?? "",
      isi: data?.isi ?? "",
      status: data?.status ?? "",
    },
  });

  useEffect(() => { if (data?.id) form.setValue("id", data.id) }, [data?.id, form]);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const { mutateAsync, isPending } = useUpsertKomentar(form, { onSuccess });

  const onSubmit = async (values: FormValues) => {
    const fd = new FormData();
    if (values.id != null) fd.append("id", String(values.id));
    if (values.nama) fd.append("nama", values.nama);
    if (values.email) fd.append("email", values.email);
    if (values.isi) fd.append("isi", values.isi);
    if (values.status) fd.append("status", values.status);
    try {
      await mutateAsync(fd);
    } catch {}
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField control={form.control} name="nama" render={({ field }) => (
          <FormItem>
            <FormLabel>Nama</FormLabel>
            <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl><Input type="email" {...field} value={field.value ?? ""} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="isi" render={({ field }) => (
          <FormItem>
            <FormLabel>Isi</FormLabel>
            <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="status" render={({ field }) => (
          <FormItem>
            <FormLabel>Status</FormLabel>
            <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
          <Button type="button" variant="outline" onClick={onClosed} disabled={isPending} className="w-full sm:w-auto">Batal</Button>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">{isPending ? "Menyimpan..." : data?.id ? "Simpan Perubahan" : "Simpan"}</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
