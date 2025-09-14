"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useRouter } from "next/navigation";
import type { Penawaran, PenawaranItem } from "@/types/penawaran";
import PenawaranService from "../api/penawaran.service";
import ProdukService from "@features/admin/produk/api/produk.service";
import { Produk } from "@/types/produk";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import PelangganService from "@/features/admin/pelanggan/api/pelanggan.service";
import { Pelanggan } from "@/types/pelanggan";

type FormValues = {
  root?: string;
  id?: number | null;
  nomor?: string | null;
  id_pelanggan?: number | null;
  subtotal?: number | null;
  diskon?: number | null;
  pajak?: number | null;
  total?: number | null;
  status?: string | null;
};

type Props = {
  data?: Penawaran | null;
  onClosed?: () => void;
};

export default function PenawaranDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      nomor: data?.nomor ?? "",
      id_pelanggan: data?.id_pelanggan ?? null,
      subtotal: data?.subtotal ?? 0,
      diskon: data?.diskon ?? 0,
      pajak: data?.pajak ?? 0,
      total: data?.total ?? 0,
      status: data?.status ?? "",
    },
    mode: "onSubmit",
  });

  const [items, setItems] = useState<PenawaranItem[]>(() => data?.items ?? []);
  const [produkList, setProdukList] = useState<Produk[]>([]);
  const [pelangganList, setPelangganList] = useState<Pelanggan[]>([]);

  useEffect(() => {
    if (data?.id) form.setValue("id", data.id);
  }, [data?.id, form]);

  useEffect(() => {
    const fetchProduk = async () => {
      try {
        const res = await ProdukService.getListProduk({ perPage: 100, page: 1 });
        setProdukList(res.data ?? []);
      } catch {}
    };
    const fetchPelanggan = async () => {
      try {
        const p = await PelangganService.getAll();
        setPelangganList(p);
      } catch {}
    };
    fetchProduk();
    fetchPelanggan();
  }, []);

  const recalc = useMemo(() => (list: PenawaranItem[]) => {
    const subtotal = list.reduce((s, i) => s + (Number(i.total) || 0), 0);
    const diskon = Number(form.getValues("diskon")) || 0;
    const pajak = Number(form.getValues("pajak")) || 0;
    const total = subtotal - diskon + pajak;
    form.setValue("subtotal", subtotal);
    form.setValue("total", total);
  }, [form]);

  useEffect(() => { recalc(items); }, [items, recalc]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id_produk: null, nama_item: "", deskripsi: "", qty: 1, harga_satuan: 0, total: 0 },
    ]);
  };
  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };
  const updateItem = (idx: number, patch: Partial<PenawaranItem>) => {
    setItems((prev) => {
      const next = [...prev];
      const cur = { ...next[idx], ...patch } as PenawaranItem;
      const qty = Number(cur.qty) || 0;
      const harga = Number(cur.harga_satuan) || 0;
      cur.total = qty * harga;
      next[idx] = cur;
      return next;
    });
  };

  const onSubmit = async (values: FormValues) => {
    const fd = new FormData();
    if (values.id != null) fd.append("id", String(values.id));
    if (values.nomor) fd.append("nomor", values.nomor);
    if (values.id_pelanggan != null) fd.append("id_pelanggan", String(values.id_pelanggan));
    if (values.subtotal != null) fd.append("subtotal", String(values.subtotal));
    if (values.diskon != null) fd.append("diskon", String(values.diskon));
    if (values.pajak != null) fd.append("pajak", String(values.pajak));
    if (values.total != null) fd.append("total", String(values.total));
    if (values.status) fd.append("status", values.status);

    items.forEach((item, idx) => {
      if (item.id_produk != null) fd.append(`items[${idx}][id_produk]`, String(item.id_produk));
      if (item.nama_item) fd.append(`items[${idx}][nama_item]`, item.nama_item);
      if (item.deskripsi) fd.append(`items[${idx}][deskripsi]`, item.deskripsi);
      fd.append(`items[${idx}][qty]`, String(item.qty ?? 0));
      fd.append(`items[${idx}][harga_satuan]`, String(item.harga_satuan ?? 0));
      fd.append(`items[${idx}][total]`, String(item.total ?? 0));
    });

    try {
      const result = await PenawaranService.save(fd);
      onClosed?.();
      router.refresh();
      return result;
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="nomor" render={({ field }) => (
            <FormItem>
              <FormLabel>Nomor</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="Nomor penawaran" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="id_pelanggan" render={({ field }) => (
            <FormItem>
              <FormLabel>Pelanggan</FormLabel>
              <Select value={field.value != null ? String(field.value) : undefined} onValueChange={(v) => field.onChange(Number(v))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih pelanggan" />
                </SelectTrigger>
                <SelectContent>
                  {pelangganList.map((pl) => (
                    <SelectItem key={pl.id} value={String(pl.id)}>
                      {pl.nama}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="diskon" render={({ field }) => (
            <FormItem>
              <FormLabel>Diskon</FormLabel>
              <FormControl>
                <Input type="number" {...field} value={field.value != null ? Number(field.value) : ("" as unknown as number)} placeholder="0" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="pajak" render={({ field }) => (
            <FormItem>
              <FormLabel>Pajak</FormLabel>
              <FormControl>
                <Input type="number" {...field} value={field.value != null ? Number(field.value) : ("" as unknown as number)} placeholder="0" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Item Penawaran</h4>
            <Button type="button" variant="outline" onClick={addItem}>Tambah Item</Button>
          </div>
          <div className="border rounded-md overflow-hidden">
            <div className="grid grid-cols-12 gap-2 p-2 bg-muted text-sm font-medium">
              <div className="col-span-4">Produk / Nama Item</div>
              <div className="col-span-2 text-right">Qty</div>
              <div className="col-span-3 text-right">Harga Satuan</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1 text-center">Aksi</div>
            </div>
            {items.length === 0 ? (
              <div className="p-4 text-center text-sm text-muted-foreground">Belum ada item.</div>
            ) : (
              items.map((it, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 p-2 items-center border-t">
                  <div className="col-span-4 space-y-2">
                    <Select
                      value={it.id_produk != null ? String(it.id_produk) : undefined}
                      onValueChange={(val) => {
                        const prod = produkList.find((p) => String(p.id) === val);
                        if (prod) {
                          updateItem(idx, { id_produk: prod.id ?? null, nama_item: prod.nama ?? "", harga_satuan: prod.harga ?? 0 });
                        } else {
                          updateItem(idx, { id_produk: null });
                        }
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Pilih produk" />
                      </SelectTrigger>
                      <SelectContent>
                        {produkList.map((p) => (
                          <SelectItem key={p.id} value={String(p.id)}>{p.nama}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input value={it.nama_item ?? ""} onChange={(e) => updateItem(idx, { nama_item: e.target.value })} placeholder="Nama item" />
                  </div>
                  <div className="col-span-2">
                    <Input className="text-right" type="number" value={(it.qty as number) ?? 0} onChange={(e) => updateItem(idx, { qty: Number(e.target.value || 0) })} />
                  </div>
                    <div className="col-span-3">
                    <Input className="text-right" type="number" value={(it.harga_satuan as number) ?? 0} onChange={(e) => updateItem(idx, { harga_satuan: Number(e.target.value || 0) })} />
                  </div>
                  <div className="col-span-2 text-right pr-2">
                    {Number(it.total || 0).toLocaleString("id-ID")}
                  </div>
                  <div className="col-span-1 text-center">
                    <Button type="button" variant="destructive" size="sm" onClick={() => removeItem(idx)}>Hapus</Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormField control={form.control} name="subtotal" render={({ field }) => (
            <FormItem>
              <FormLabel>Subtotal</FormLabel>
              <FormControl>
                <Input readOnly {...field} value={field.value != null ? Number(field.value) : ("" as unknown as number)} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <div />
          <FormField control={form.control} name="total" render={({ field }) => (
            <FormItem>
              <FormLabel>Total</FormLabel>
              <FormControl>
                <Input readOnly {...field} value={field.value != null ? Number(field.value) : ("" as unknown as number)} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>

        <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
          <Button type="button" variant="outline" onClick={onClosed} className="w-full sm:w-auto">
            Batal
          </Button>
          <Button type="submit" className="w-full sm:w-auto">
            {data?.id ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
