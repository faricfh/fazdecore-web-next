"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertKategori } from "@features/admin/kategori/hooks/useUpsertKategori";
import type { Kategori } from "@/types/kategori";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface KategoriFormValues {
  root?: string;
  id?: number | null;
  nama: string;
  gambar?: File | null;
}

export default function KategoriDialogForm({ kategori, onClosed }: { kategori?: Kategori | null; onClosed?: () => void }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const isEdit = Boolean(kategori?.id);
  const successMessage = isEdit ? "Kategori berhasil diperbarui" : "Kategori berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui kategori" : "Gagal menyimpan kategori";

  const { mutateAsync, isPending } = useUpsertKategori(form, {
    onSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: KategoriFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    if (values.gambar instanceof File) formData.append("gambar", values.gambar);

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
              <FormLabel>
                Gambar {!isEdit && <span className="text-destructive">*</span>}
              </FormLabel>
              {isEdit && kategori?.url_gambar && !field.value && (
                <div className="w-[80px] h-[80px] overflow-hidden rounded border bg-gray-100 mb-1">
                  <Image
                    src={kategori.url_gambar}
                    alt={kategori.nama ?? "gambar"}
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
                  ref={fileInputRef}
                  onChange={(e) => field.onChange(e.target.files?.[0] ?? null)}
                />
              </FormControl>
              <p className="text-xs text-muted-foreground">jpeg/png/jpg, maks 2MB</p>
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