"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import InputNominal from "@/components/form/InputNominal";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/AppDialog";
import Image from "next/image";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useUpsertPaket } from "@features/admin/paket/hooks/useUpsertPaket";
import type { Paket } from "@features/admin/paket/types";

const DEFAULT_REDIRECT = "/admin/paket";

type PaketFormValues = {
  root?: string;
  id?: number | null;
  nama: string;
  deskripsi?: string | null;
  harga_min?: string | null;
  harga_max?: string | null;
  gambar?: File | null;
  is_featured: boolean;
  is_active: boolean;
  urutan?: string | null;
};

type LocalItem = {
  _key: string;
  id?: number | null;
  nama: string;
  urutan: number;
};

type ItemDialogState = {
  open: boolean;
  editKey: string | null;
  nama: string;
  urutan: string;
  namaError: string;
};

const DEFAULT_ITEM_DIALOG: ItemDialogState = {
  open: false,
  editKey: null,
  nama: "",
  urutan: "1",
  namaError: "",
};

type Props = {
  paket?: Paket | null;
  defaultUrutan?: number;
  redirectPath?: string;
  onCancel?: () => void;
};

export default function PaketForm({ paket, defaultUrutan, redirectPath = DEFAULT_REDIRECT, onCancel }: Props) {
  const router = useRouter();
  const form = useForm<PaketFormValues>({
    defaultValues: {
      root: "",
      id: paket?.id ?? null,
      nama: paket?.nama ?? "",
      deskripsi: paket?.deskripsi ?? "",
      harga_min: paket?.harga_min != null ? String(paket.harga_min) : "",
      harga_max: paket?.harga_max != null ? String(paket.harga_max) : "",
      gambar: null,
      is_featured: paket?.is_featured ?? false,
      is_active: paket?.is_active ?? true,
      urutan: paket?.urutan != null ? String(paket.urutan) : defaultUrutan != null ? String(defaultUrutan) : "0",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (paket?.id) form.setValue("id", paket.id);
  }, [paket?.id, form]);

  const isEdit = Boolean(paket?.id);

  // --- Local items state ---
  const [localItems, setLocalItems] = useState<LocalItem[]>(() =>
    (paket?.items ?? []).map((item) => ({
      _key: String(item.id ?? Math.random()),
      id: item.id,
      nama: item.nama ?? "",
      urutan: item.urutan ?? 0,
    }))
  );
  const [itemDialog, setItemDialog] = useState<ItemDialogState>(DEFAULT_ITEM_DIALOG);

  const handleOpenAddItem = () => {
    setItemDialog({
      open: true,
      editKey: null,
      nama: "",
      urutan: String(localItems.length + 1),
      namaError: "",
    });
  };

  const handleOpenEditItem = (item: LocalItem) => {
    setItemDialog({
      open: true,
      editKey: item._key,
      nama: item.nama,
      urutan: String(item.urutan),
      namaError: "",
    });
  };

  const handleSaveItem = () => {
    if (!itemDialog.nama.trim()) {
      setItemDialog((prev) => ({ ...prev, namaError: "Nama item wajib diisi" }));
      return;
    }
    const urutan = Number(itemDialog.urutan) || 0;
    if (itemDialog.editKey !== null) {
      setLocalItems((prev) =>
        prev.map((item) =>
          item._key === itemDialog.editKey
            ? { ...item, nama: itemDialog.nama.trim(), urutan }
            : item
        )
      );
    } else {
      setLocalItems((prev) => [
        ...prev,
        { _key: Math.random().toString(36).slice(2), nama: itemDialog.nama.trim(), urutan },
      ]);
    }
    setItemDialog(DEFAULT_ITEM_DIALOG);
  };

  const handleDeleteItem = (key: string) => {
    setLocalItems((prev) => prev.filter((item) => item._key !== key));
  };

  // --- Mutation ---
  const { mutateAsync, isPending } = useUpsertPaket(form, {
    onSuccess: () => {
      router.push(redirectPath);
      router.refresh();
    },
    successMessage: isEdit ? "Paket berhasil diperbarui" : "Paket berhasil disimpan",
    errorMessage: isEdit ? "Gagal memperbarui paket" : "Gagal menyimpan paket",
  });

  const onSubmit = async (values: PaketFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    if (values.deskripsi) formData.append("deskripsi", values.deskripsi);
    if (values.harga_min) formData.append("harga_min", values.harga_min);
    if (values.harga_max) formData.append("harga_max", values.harga_max);
    if (values.gambar instanceof File) formData.append("gambar", values.gambar);
    formData.append("is_featured", values.is_featured ? "1" : "0");
    formData.append("is_active", values.is_active ? "1" : "0");
    if (values.urutan) formData.append("urutan", values.urutan);
    localItems.forEach((item, idx) => {
      if (item.id != null) formData.append(`items[${idx}][id]`, String(item.id));
      formData.append(`items[${idx}][nama]`, item.nama);
      formData.append(`items[${idx}][urutan]`, String(item.urutan));
    });
    try {
      await mutateAsync(formData);
    } catch {}
  };

  const handleCancel = () => {
    if (onCancel) { onCancel(); return; }
    router.push(redirectPath);
  };

  return (
    <>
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
                  <Input {...field} placeholder="Masukkan nama paket" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="deskripsi"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Deskripsi</FormLabel>
                <FormControl>
                  <Textarea {...field} value={field.value ?? ""} placeholder="Deskripsi paket dekorasi" rows={4} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="harga_min"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Harga Minimum</FormLabel>
                  <InputNominal
                    value={field.value ?? ""}
                    onChange={(raw: string) => field.onChange(raw)}
                    placeholder="1.500.000"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="harga_max"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Harga Maksimum</FormLabel>
                  <InputNominal
                    value={field.value ?? ""}
                    onChange={(raw: string) => field.onChange(raw)}
                    placeholder="2.500.000"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="gambar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gambar</FormLabel>
                {isEdit && paket?.url_gambar && !field.value && (
                  <div className="w-[100px] h-[100px] overflow-hidden rounded border bg-gray-100 mb-1">
                    <Image
                      src={paket.url_gambar}
                      alt={paket.nama ?? "gambar"}
                      width={100}
                      height={100}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
                <FormControl>
                  <Input
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={(e) => field.onChange(e.target.files?.[0] ?? null)}
                  />
                </FormControl>
                <p className="text-xs text-muted-foreground">jpeg/png/jpg, maks 2MB</p>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="urutan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Urutan Tampil</FormLabel>
                  <FormControl>
                    <Input type="number" min={0} {...field} value={field.value ?? ""} placeholder="0" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="is_active"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-3 rounded-lg border p-4">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div>
                    <FormLabel className="text-base cursor-pointer">Aktif</FormLabel>
                    <p className="text-sm text-muted-foreground">Paket akan tampil di halaman publik</p>
                  </div>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="is_featured"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-3 rounded-lg border p-4">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div>
                    <FormLabel className="text-base cursor-pointer">Tandai sebagai Unggulan</FormLabel>
                    <p className="text-sm text-muted-foreground">Paket akan ditampilkan sebagai paket unggulan</p>
                  </div>
                </FormItem>
              )}
            />
          </div>

          {/* Items Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium leading-none">Item / Keuntungan Paket</p>
                <p className="text-xs text-muted-foreground mt-1">Daftar item yang akan ditampilkan dalam paket</p>
              </div>
              <Button type="button" size="sm" onClick={handleOpenAddItem}>
                <Plus className="size-4" />
                Tambah Item
              </Button>
            </div>

            {localItems.length === 0 ? (
              <p className="text-sm text-muted-foreground italic py-4 text-center border rounded-md">
                Belum ada item. Klik &quot;Tambah Item&quot; untuk menambahkan.
              </p>
            ) : (
              <ul className="divide-y border rounded-md">
                {localItems.map((item) => (
                  <li key={item._key} className="flex items-center justify-between px-4 py-3 gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs text-muted-foreground w-6 shrink-0 text-center tabular-nums">{item.urutan}</span>
                      <span className="text-sm truncate">{item.nama}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button variant="ghost" size="icon" className="h-7 w-7" type="button" onClick={() => handleOpenEditItem(item)}>
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        type="button"
                        className="h-7 w-7 text-destructive hover:text-destructive"
                        onClick={() => handleDeleteItem(item._key)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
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

      {/* Item Dialog — renders via portal, not nested inside <form> */}
      <Dialog
        open={itemDialog.open}
        onOpenChange={(open) => { if (!open) setItemDialog(DEFAULT_ITEM_DIALOG); }}
      >
        <DialogContent size="sm">
          <DialogHeader className="-mx-6 -mt-6 px-6 py-4 border-b flex flex-row items-center">
            <DialogTitle>{itemDialog.editKey !== null ? "Ubah Item" : "Tambah Item"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="item-nama">
                Nama Item <span className="text-destructive">*</span>
              </Label>
              <Input
                id="item-nama"
                value={itemDialog.nama}
                onChange={(e) => setItemDialog((prev) => ({ ...prev, nama: e.target.value, namaError: "" }))}
                placeholder="Contoh: Backdrop 3x4 meter"
              />
              {itemDialog.namaError && (
                <p className="text-xs text-destructive">{itemDialog.namaError}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="item-urutan">Urutan</Label>
              <Input
                id="item-urutan"
                type="number"
                min={0}
                value={itemDialog.urutan}
                onChange={(e) => setItemDialog((prev) => ({ ...prev, urutan: e.target.value }))}
                placeholder="1"
              />
            </div>
          </div>
          <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
            <Button type="button" variant="outline" onClick={() => setItemDialog(DEFAULT_ITEM_DIALOG)}>
              Batal
            </Button>
            <Button type="button" onClick={handleSaveItem}>
              {itemDialog.editKey !== null ? "Simpan Perubahan" : "Tambah"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
