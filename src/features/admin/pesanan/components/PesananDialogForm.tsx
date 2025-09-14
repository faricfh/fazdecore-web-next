"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useRouter } from "next/navigation";
import type { Pesanan, PesananItem } from "@/types/pesanan";
import PesananService from "../api/pesanan.service";
import ProdukService from "@features/admin/produk/api/produk.service";
import { Produk } from "@/types/produk";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import PelangganService from "@/features/admin/pelanggan/api/pelanggan.service";
import PenawaranService from "@/features/admin/penawaran/api/penawaran.service";
import { Pelanggan } from "@/types/pelanggan";
import { Penawaran } from "@/types/penawaran";

type FormValues = {
  root?: string;
  id?: number | null;
  kode?: string | null;
  id_pelanggan?: number | null;
  id_penawaran?: number | null;
  subtotal?: number | null;
  diskon?: number | null;
  pajak?: number | null;
  total?: number | null;
  status?: string | null;
  catatan?: string | null;
};

type Props = {
  data?: Pesanan | null;
  onClosed?: () => void;
};

export default function PesananDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      kode: data?.kode ?? "",
      id_pelanggan: data?.id_pelanggan ?? null,
      id_penawaran: data?.id_penawaran ?? null,
      subtotal: data?.subtotal ?? 0,
      diskon: data?.diskon ?? 0,
      pajak: data?.pajak ?? 0,
      total: data?.total ?? 0,
      status: data?.status ?? "",
      catatan: data?.catatan ?? "",
    },
    mode: "onSubmit",
  });

  const [items, setItems] = useState<PesananItem[]>(() => data?.items ?? []);
  const [produkList, setProdukList] = useState<Produk[]>([]);
  const [pelangganList, setPelangganList] = useState<Pelanggan[]>([]);
  const [penawaranList, setPenawaranList] = useState<Penawaran[]>([]);

  useEffect(() => {
    if (data?.id) form.setValue("id", data.id);
  }, [data?.id, form]);

  useEffect(() => {
    const fetchRefs = async () => {
      try {
        const res = await ProdukService.getListProduk({ perPage: 100, page: 1 });
        setProdukList(res.data ?? []);
      } catch {}
      try {
        const pel = await PelangganService.getAll();
        setPelangganList(pel);
      } catch {}
      try {
        const pen = await PenawaranService.getList({ page: 1, perPage: 100 });
        setPenawaranList(pen.data ?? []);
      } catch {}
    };
    fetchRefs();
  }, []);

  const recalc = useMemo(() => (list: PesananItem[]) => {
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
  const updateItem = (idx: number, patch: Partial<PesananItem>) => {
    setItems((prev) => {
      const next = [...prev];
      const cur = { ...next[idx], ...patch } as PesananItem;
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
    if (values.kode) fd.append("kode", values.kode);
    if (values.id_pelanggan != null) fd.append("id_pelanggan", String(values.id_pelanggan));
    if (values.id_penawaran != null) fd.append("id_penawaran", String(values.id_penawaran));
    if (values.subtotal != null) fd.append("subtotal", String(values.subtotal));
    if (values.diskon != null) fd.append("diskon", String(values.diskon));
    if (values.pajak != null) fd.append("pajak", String(values.pajak));
    if (values.total != null) fd.append("total", String(values.total));
    if (values.status) fd.append("status", values.status);
    if (values.catatan) fd.append("catatan", values.catatan);

    items.forEach((item, idx) => {
      if (item.id_produk != null) fd.append(`items[${idx}][id_produk]`, String(item.id_produk));
      if (item.nama_item) fd.append(`items[${idx}][nama_item]`, item.nama_item);
      if (item.deskripsi) fd.append(`items[${idx}][deskripsi]`, item.deskripsi);
      fd.append(`items[${idx}][qty]`, String(item.qty ?? 0));
      fd.append(`items[${idx}][harga_satuan]`, String(item.harga_satuan ?? 0));
      fd.append(`items[${idx}][total]`, String(item.total ?? 0));
    });

    try {
      const result = await PesananService.save(fd);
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
          <FormField control={form.control} name="kode" render={({ field }) => (
            <FormItem>
              <FormLabel>Kode</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="Kode pesanan" />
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

          <FormField control={form.control} name="id_penawaran" render={({ field }) => (
            <FormItem>
              <FormLabel>Penawaran</FormLabel>
              <Select value={field.value != null ? String(field.value) : undefined} onValueChange={(v) => field.onChange(Number(v))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih penawaran" />
                </SelectTrigger>
                <SelectContent>
                  {penawaranList.map((pn) => (
                    <SelectItem key={pn.id} value={String(pn.id)}>
                      {pn.nomor || `Penawaran ${pn.id}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
            <h4 className="font-semibold">Item Pesanan</h4>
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
