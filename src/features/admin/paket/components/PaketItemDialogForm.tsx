"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertPaketItem } from "@features/admin/paket/hooks/useUpsertPaketItem";
import type { PaketItem } from "@features/admin/paket/types";
import { useRouter } from "next/navigation";

type PaketItemFormValues = {
  root?: string;
  id?: number | null;
  id_paket: number;
  nama: string;
  urutan?: string | null;
};

type Props = {
  item?: PaketItem | null;
  paketId: number;
  onClosed?: () => void;
};

export default function PaketItemDialogForm({ item, paketId, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<PaketItemFormValues>({
    defaultValues: {
      root: "",
      id: item?.id ?? null,
      id_paket: paketId,
      nama: item?.nama ?? "",
      urutan: item?.urutan != null ? String(item.urutan) : "0",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (item?.id) form.setValue("id", item.id);
  }, [item?.id, form]);

  const isEdit = Boolean(item?.id);

  const { mutateAsync, isPending } = useUpsertPaketItem(form, {
    onSuccess: () => {
      onClosed?.();
      router.refresh();
    },
    successMessage: isEdit ? "Item berhasil diperbarui" : "Item berhasil ditambahkan",
    errorMessage: isEdit ? "Gagal memperbarui item" : "Gagal menambahkan item",
  });

  const onSubmit = async (values: PaketItemFormValues) => {
    const body: Record<string, unknown> = {};
    if (values.id != null) body["id"] = values.id;
    body["id_paket"] = values.id_paket;
    body["nama"] = values.nama;
    if (values.urutan) body["urutan"] = Number(values.urutan);
    try {
      await mutateAsync(body);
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
              <FormLabel>Nama Item <span className="text-destructive">*</span></FormLabel>
              <FormControl>
                <Input {...field} placeholder="Contoh: Backdrop 3x4 meter" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="urutan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Urutan</FormLabel>
              <FormControl>
                <Input type="number" min={0} {...field} value={field.value ?? ""} placeholder="0" />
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
            {isPending ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
