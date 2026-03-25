"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertTag } from "@features/admin/tag/hooks/useUpsertTag";
import type { Tag } from "@features/admin/tag/types";
import { useRouter } from "next/navigation";

type TagFormValues = {
  root?: string;
  id?: number | null;
  nama: string;
  slug?: string | null;
};

type Props = {
  tag?: Tag | null;
  onClosed?: () => void;
};

export default function TagDialogForm({ tag, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<TagFormValues>({
    defaultValues: {
      root: "",
      id: tag?.id ?? null,
      nama: tag?.nama ?? "",
      slug: tag?.slug ?? "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (tag?.id) form.setValue("id", tag.id);
  }, [tag?.id, form]);

  const isEdit = Boolean(tag?.id);

  const { mutateAsync, isPending } = useUpsertTag(form, {
    onSuccess: () => {
      onClosed?.();
      router.refresh();
    },
    successMessage: isEdit ? "Tag berhasil diperbarui" : "Tag berhasil disimpan",
    errorMessage: isEdit ? "Gagal memperbarui tag" : "Gagal menyimpan tag",
  });

  const onSubmit = async (values: TagFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    if (values.slug) formData.append("slug", values.slug);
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
              <FormLabel>Nama <span className="text-destructive">*</span></FormLabel>
              <FormControl>
                <Input {...field} placeholder="Masukkan nama tag" />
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
                <Input {...field} value={field.value ?? ""} placeholder="contoh-tag" />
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
            {isPending ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
