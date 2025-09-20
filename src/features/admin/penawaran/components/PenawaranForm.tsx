"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import Combobox from "@/components/form/Combobox";
import { Button } from "@/components/ui/Button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import ProdukService from "@/features/admin/produk/api/produk.service";
import { useUpsertPenawaran } from "@/features/admin/penawaran/hooks/useUpsertPenawaran";
import PelangganService from "@/features/admin/pelanggan/api/pelanggan.service";
import type { Penawaran, PenawaranItem } from "@/types/penawaran";
import type { Pelanggan } from "@/types/pelanggan";
import type { Produk } from "@/types/produk";

const DEFAULT_REDIRECT = "/admin/penawaran";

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
  redirectPath?: string;
  onCancel?: () => void;
};

export default function PenawaranForm({ data, redirectPath = DEFAULT_REDIRECT, onCancel }: Props) {
  const router = useRouter();
  const [items, setItems] = useState<PenawaranItem[]>(() => data?.items ?? []);
  const [produkList, setProdukList] = useState<Produk[]>([]);
  const [pelangganList, setPelangganList] = useState<Pelanggan[]>([]);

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
        const list = await PelangganService.getAll();
        setPelangganList(list);
      } catch {}
    };

    fetchRefs();
  }, []);

  const recalc = useCallback(
    (list: PenawaranItem[]) => {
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

  const updateItem = (idx: number, patch: Partial<PenawaranItem>) => {
    setItems((prev) => {
      const next = [...prev];
      const current = { ...next[idx], ...patch } as PenawaranItem;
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
  const successMessage = isEdit ? "Penawaran berhasil diperbarui" : "Penawaran berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui penawaran" : "Gagal menyimpan penawaran";

  const { mutateAsync, isPending } = useUpsertPenawaran(form, {
    onSuccess: handleSuccess,
    successMessage,
    errorMessage,
  });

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
            name="nomor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nomor Penawaran</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} placeholder="Misal: OFF-001" />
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
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Item Penawaran</h4>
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

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="Status penawaran" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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
