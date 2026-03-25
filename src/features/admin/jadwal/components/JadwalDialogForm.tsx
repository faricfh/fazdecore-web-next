"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { useUpsertJadwal } from "@features/admin/jadwal/hooks/useUpsertJadwal";
import type { Jadwal, JadwalStatus } from "@features/admin/jadwal/types";
import { useRouter } from "next/navigation";

type JadwalFormValues = {
  root?: string;
  id?: number | null;
  tanggal: string;
  status: JadwalStatus | "";
  catatan?: string | null;
};

type Props = {
  jadwal?: Jadwal | null;
  onClosed?: () => void;
};

const STATUS_OPTIONS: { value: JadwalStatus; label: string }[] = [
  { value: "tersedia", label: "Tersedia" },
  { value: "terpesan", label: "Terpesan" },
  { value: "blokir", label: "Blokir" },
];

export default function JadwalDialogForm({ jadwal, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<JadwalFormValues>({
    defaultValues: {
      root: "",
      id: jadwal?.id ?? null,
      tanggal: jadwal?.tanggal ?? "",
      status: jadwal?.status ?? "",
      catatan: jadwal?.catatan ?? "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (jadwal?.id) form.setValue("id", jadwal.id);
  }, [jadwal?.id, form]);

  const isEdit = Boolean(jadwal?.id);

  const { mutateAsync, isPending } = useUpsertJadwal(form, {
    onSuccess: () => {
      onClosed?.();
      router.refresh();
    },
    successMessage: isEdit ? "Jadwal berhasil diperbarui" : "Jadwal berhasil disimpan",
    errorMessage: isEdit ? "Gagal memperbarui jadwal" : "Gagal menyimpan jadwal",
  });

  const onSubmit = async (values: JadwalFormValues) => {
    const body: Record<string, unknown> = {};
    if (values.id != null) body["id"] = values.id;
    body["tanggal"] = values.tanggal;
    body["status"] = values.status;
    if (values.catatan) body["catatan"] = values.catatan;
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
          name="tanggal"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tanggal <span className="text-destructive">*</span></FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status <span className="text-destructive">*</span></FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {STATUS_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="catatan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan <span className="text-muted-foreground text-xs">(opsional)</span></FormLabel>
              <FormControl>
                <Textarea {...field} value={field.value ?? ""} placeholder="Catatan tambahan, maks 255 karakter" maxLength={255} />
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
