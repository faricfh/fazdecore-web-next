"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useRouter } from "next/navigation";
import { Pembayaran } from "@/types/pembayaran";
import { useUpsertPembayaran } from "@/features/admin/pembayaran/hooks/useUpsertPembayaran";
import FormDatePicker from "@/components/form/FormDatePicker";
import PesananService from "@features/admin/pesanan/api/pesanan.service";
import { Pesanan } from "@/types/pesanan";
import Combobox from "@/components/form/Combobox";

type FormValues = {
  root?: string;
  id?: number | null;
  id_pesanan?: number | null;
  metode?: string | null;
  jumlah?: number | null;
  tanggal_bayar?: string | null;
  status?: string | null;
  bukti_url?: string | null;
  keterangan?: string | null;
};

type Props = { data?: Pembayaran | null; onClosed?: () => void };

export default function PembayaranDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const [pesananList, setPesananList] = useState<Pesanan[]>([]);
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      id_pesanan: data?.id_pesanan ?? null,
      metode: data?.metode ?? "",
      jumlah: data?.jumlah ?? 0,
      tanggal_bayar: data?.tanggal_bayar ?? "",
      status: data?.status ?? "",
      bukti_url: data?.bukti_url ?? "",
      keterangan: data?.keterangan ?? "",
    },
  });

  useEffect(() => {
    if (data?.id) form.setValue("id", data.id);
  }, [data?.id, form]);

  useEffect(() => {
    const fetchPesanan = async () => {
      try {
        const res = await PesananService.getList({ page: 1, perPage: 100 });
        setPesananList(res.data ?? []);
      } catch {}
    };
    fetchPesanan();
  }, []);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const isEdit = Boolean(data?.id);
  const successMessage = isEdit ? "Pembayaran berhasil diperbarui" : "Pembayaran berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui pembayaran" : "Gagal menyimpan pembayaran";

  const { mutateAsync, isPending } = useUpsertPembayaran(form, {
    onSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: FormValues) => {
    const fd = new FormData();
    if (values.id != null) fd.append("id", String(values.id));
    if (values.id_pesanan != null) fd.append("id_pesanan", String(values.id_pesanan));
    if (values.metode) fd.append("metode", values.metode);
    if (values.jumlah != null) fd.append("jumlah", String(values.jumlah));
    if (values.tanggal_bayar) fd.append("tanggal_bayar", values.tanggal_bayar);
    if (values.status) fd.append("status", values.status);
    if (values.bukti_url) fd.append("bukti_url", values.bukti_url);
    if (values.keterangan) fd.append("keterangan", values.keterangan);
    try {
      await mutateAsync(fd);
    } catch {}
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="id_pesanan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pesanan</FormLabel>
                <FormControl>
                  <Combobox
                    value={field.value ?? null}
                    onChange={(v) => field.onChange(v as number | null)}
                    options={pesananList.map((ps) => ({ value: ps.id ?? "", label: ps.kode || `Pesanan ${ps.id}` }))}
                    placeholder="Pilih pesanan"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="metode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Metode</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="jumlah"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jumlah</FormLabel>
                <FormControl>
                  <Input type="number" {...field} value={field.value != null ? Number(field.value) : ("" as unknown as number)} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormDatePicker control={form.control} name="tanggal_bayar" label="Tanggal Bayar" />
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="bukti_url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bukti URL</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="keterangan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Keterangan</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} />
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