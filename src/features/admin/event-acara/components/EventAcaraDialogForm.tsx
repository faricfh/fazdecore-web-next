"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useRouter } from "next/navigation";
import { EventAcara } from "@/types/eventAcara";
import EventAcaraService from "@features/admin/event-acara/api/eventAcara.service";
import FormDatePicker from "@/components/form/FormDatePicker";
import PesananService from "@/features/admin/pesanan/api/pesanan.service";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { Pesanan } from "@/types/pesanan";

type FormValues = {
  root?: string;
  id?: number | null;
  id_pesanan?: number | null;
  judul?: string | null;
  tanggal_mulai?: string | null;
  tanggal_selesai?: string | null;
  lokasi_text?: string | null;
  status?: string | null;
  catatan?: string | null;
};

type Props = { data?: EventAcara | null; onClosed?: () => void };

export default function EventAcaraDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const [pesananList, setPesananList] = useState<Pesanan[]>([]);
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      id_pesanan: data?.id_pesanan ?? null,
      judul: data?.judul ?? "",
      tanggal_mulai: data?.tanggal_mulai ?? "",
      tanggal_selesai: data?.tanggal_selesai ?? "",
      lokasi_text: data?.lokasi_text ?? "",
      status: data?.status ?? "",
      catatan: data?.catatan ?? "",
    },
  });

  useEffect(() => { if (data?.id) form.setValue("id", data.id) }, [data?.id, form]);
  useEffect(() => {
    const fetchPesanan = async () => {
      try {
        const res = await PesananService.getList({ page: 1, perPage: 100 });
        setPesananList(res.data ?? []);
      } catch {}
    };
    fetchPesanan();
  }, []);

  const onSubmit = async (values: FormValues) => {
    const fd = new FormData();
    if (values.id != null) fd.append("id", String(values.id));
    if (values.id_pesanan != null) fd.append("id_pesanan", String(values.id_pesanan));
    if (values.judul) fd.append("judul", values.judul);
    if (values.tanggal_mulai) fd.append("tanggal_mulai", values.tanggal_mulai);
    if (values.tanggal_selesai) fd.append("tanggal_selesai", values.tanggal_selesai);
    if (values.lokasi_text) fd.append("lokasi_text", values.lokasi_text);
    if (values.status) fd.append("status", values.status);
    if (values.catatan) fd.append("catatan", values.catatan);
    try {
      await EventAcaraService.save(fd);
      onClosed?.();
      router.refresh();
    } catch {}
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="id_pesanan" render={({ field }) => (
            <FormItem>
              <FormLabel>Pesanan</FormLabel>
              <Select value={field.value != null ? String(field.value) : undefined} onValueChange={(v) => field.onChange(Number(v))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih pesanan" />
                </SelectTrigger>
                <SelectContent>
                  {pesananList.map((ps) => (
                    <SelectItem key={ps.id} value={String(ps.id)}>
                      {ps.kode || `Pesanan ${ps.id}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="judul" render={({ field }) => (
            <FormItem>
              <FormLabel>Judul</FormLabel>
              <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormDatePicker control={form.control} name={"tanggal_mulai"} label="Tanggal Mulai" />
          <FormDatePicker control={form.control} name={"tanggal_selesai"} label="Tanggal Selesai" />
        </div>
        <FormField control={form.control} name="lokasi_text" render={({ field }) => (
          <FormItem>
            <FormLabel>Lokasi</FormLabel>
            <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="status" render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="catatan" render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan</FormLabel>
              <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
          <Button type="button" variant="outline" onClick={onClosed} className="w-full sm:w-auto">Batal</Button>
          <Button type="submit" className="w-full sm:w-auto">{data?.id ? "Simpan Perubahan" : "Simpan"}</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
