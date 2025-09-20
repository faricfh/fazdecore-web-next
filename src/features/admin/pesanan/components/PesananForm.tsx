"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import Combobox from "@/components/form/Combobox";
import { Button } from "@/components/ui/Button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import ProdukService from "@/features/admin/produk/api/produk.service";
import { useUpsertPesanan } from "@/features/admin/pesanan/hooks/useUpsertPesanan";
import PelangganService from "@/features/admin/pelanggan/api/pelanggan.service";
import PenawaranService from "@/features/admin/penawaran/api/penawaran.service";
import type { Pesanan, PesananItem } from "@/types/pesanan";
import type { Pelanggan } from "@/types/pelanggan";
import type { Penawaran } from "@/types/penawaran";
import type { Produk } from "@/types/produk";

const DEFAULT_REDIRECT = "/admin/pesanan";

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
  redirectPath?: string;
  onCancel?: () => void;
};

export default function PesananForm({ data, redirectPath = DEFAULT_REDIRECT, onCancel }: Props) {
  const router = useRouter();
  const [items, setItems] = useState<PesananItem[]>(() => data?.items ?? []);
  const [produkList, setProdukList] = useState<Produk[]>([]);
  const [pelangganList, setPelangganList] = useState<Pelanggan[]>([]);
  const [penawaranList, setPenawaranList] = useState<Penawaran[]>([]);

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

  useEffect(() => {
    if (data?.id) {
      form.setValue("id", data.id);
    }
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

  const recalc = useCallback(
    (list: PesananItem[]) => {
      const subtotal = list.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
      const diskon = Number(form.getValues("diskon")) || 0;
      const pajak = Number(form.getValues("pajak")) || 0;
      const total = subtotal - diskon + pajak;
      form.setValue("subtotal", subtotal);
      form.setValue("total", total);
    },
    [form]
  );

  const watchDiskon = form.watch("diskon");
  const watchPajak = form.watch("pajak");

  useEffect(() => {
    recalc(items);
  }, [items, recalc, watchDiskon, watchPajak]);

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
      const current = { ...next[idx], ...patch } as PesananItem;
      const qty = Number(current.qty) || 0;
      const harga = Number(current.harga_satuan) || 0;
      current.total = qty * harga;
      next[idx] = current;
      return next;
    });
  };

  const handleSuccess = () => {
    router.push(redirectPath);
    router.refresh();
  };

  const isEdit = Boolean(data?.id);
  const successMessage = isEdit ? "Pesanan berhasil diperbarui" : "Pesanan berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui pesanan" : "Gagal menyimpan pesanan";

  const { mutateAsync, isPending } = useUpsertPesanan(form, {
    onSuccess: handleSuccess,
    successMessage,
    errorMessage,
  });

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
      if (item.qty != null) fd.append(`items[${idx}][qty]`, String(item.qty));
      if (item.harga_satuan != null) fd.append(`items[${idx}][harga_satuan]`, String(item.harga_satuan));
      if (item.total != null) fd.append(`items[${idx}][total]`, String(item.total));
    });

    try {
      await mutateAsync(fd);
    } catch {}
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
      return;
    }

    router.push(redirectPath);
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="kode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kode Pesanan</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} placeholder="Misal: ORD-001" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="id_pelanggan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pelanggan</FormLabel>
                <FormControl>
                  <Combobox
                    value={field.value ?? null}
                    onChange={(v) => field.onChange(v as number | null)}
                    options={pelangganList.map((pl) => ({ value: pl.id ?? "", label: pl.nama ?? `Pelanggan ${pl.id}` }))}
                    placeholder="Pilih pelanggan"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="id_penawaran"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Penawaran</FormLabel>
                <FormControl>
                  <Combobox
                    value={field.value ?? null}
                    onChange={(v) => field.onChange(v as number | null)}
                    options={penawaranList.map((pn) => ({ value: pn.id ?? "", label: pn.nomor || `Penawaran ${pn.id}` }))}
                    placeholder="Pilih penawaran"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="diskon"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Diskon</FormLabel>
                <FormControl>
                  <Input type="number" {...field} value={field.value ?? ""} placeholder="0" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="pajak"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pajak</FormLabel>
                <FormControl>
                  <Input type="number" {...field} value={field.value ?? ""} placeholder="0" />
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
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} placeholder="Status pesanan" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="catatan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="Catatan tambahan" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Item Pesanan</h4>
            <Button type="button" variant="outline" onClick={addItem}>
              Tambah Item
            </Button>
          </div>
          <div className="overflow-hidden rounded-md border">
            <div className="grid grid-cols-12 gap-2 bg-muted p-2 text-sm font-medium">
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
                <div key={idx} className="grid grid-cols-12 items-center gap-2 border-t p-2">
                  <div className="col-span-4 space-y-2">
                    <Combobox
                      value={it.id_produk ?? null}
                      onChange={(val) => {
                        const prod = produkList.find((p) => String(p.id) === String(val ?? ""));
                        if (prod) {
                          updateItem(idx, {
                            id_produk: prod.id ?? null,
                            nama_item: prod.nama ?? "",
                            harga_satuan: prod.harga ?? 0,
                          });
                        } else {
                          updateItem(idx, { id_produk: null });
                        }
                      }}
                      options={produkList.map((p) => ({ value: p.id ?? "", label: p.nama ?? `Produk ${p.id}` }))}
                      placeholder="Pilih produk"
                    />
                    <Input
                      value={it.nama_item ?? ""}
                      onChange={(e) => updateItem(idx, { nama_item: e.target.value })}
                      placeholder="Nama item"
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      className="text-right"
                      type="number"
                      value={it.qty ?? ""}
                      onChange={(e) => updateItem(idx, { qty: Number(e.target.value || 0) })}
                    />
                  </div>
                  <div className="col-span-3">
                    <Input
                      className="text-right"
                      type="number"
                      value={it.harga_satuan ?? ""}
                      onChange={(e) => updateItem(idx, { harga_satuan: Number(e.target.value || 0) })}
                    />
                  </div>
                  <div className="col-span-2 pr-2 text-right">
                    {Number(it.total || 0).toLocaleString("id-ID")}
                  </div>
                  <div className="col-span-1 text-center">
                    <Button type="button" variant="destructive" size="sm" onClick={() => removeItem(idx)}>
                      Hapus
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="subtotal"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subtotal</FormLabel>
                <FormControl>
                  <Input readOnly {...field} value={field.value ?? ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div />
          <FormField
            control={form.control}
            name="total"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total</FormLabel>
                <FormControl>
                  <Input readOnly {...field} value={field.value ?? ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-start">
          <Button type="button" variant="outline" onClick={handleCancel} disabled={isPending} className="w-full sm:w-auto">
            Kembali
          </Button>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
