"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertPermintaan } from "@features/admin/permintaan/hooks/useUpsertPermintaan";
import { useRouter } from "next/navigation";
import type { Permintaan } from "@/types/permintaan";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import FormDatePicker from "@/components/form/FormDatePicker";
import UserService from "@/features/admin/user/api/user.service";
import PelangganService from "@/features/admin/pelanggan/api/pelanggan.service";
import { User } from "@/types/user";
import { Pelanggan } from "@/types/pelanggan";

type FormValues = {
  root?: string;
  id?: number | null;
  id_user?: number | null;
  id_pelanggan?: number | null;
  channel?: string | null;
  sumber?: string | null;
  tanggal_event?: string | null; // yyyy-mm-dd
  lokasi_text?: string | null;
  perkiraan_budget?: number | null;
  catatan?: string | null;
  status: "draft" | "ditinjau" | "ditolak" | "diproses";
};

type Props = {
  data?: Permintaan | null;
  onClosed?: () => void;
};

export default function PermintaanDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [pelanggan, setPelanggan] = useState<Pelanggan[]>([]);
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      id_user: data?.id_user ?? null,
      id_pelanggan: data?.id_pelanggan ?? null,
      channel: data?.channel ?? "",
      sumber: data?.sumber ?? "",
      tanggal_event: data?.tanggal_event ?? "",
      lokasi_text: data?.lokasi_text ?? "",
      perkiraan_budget: data?.perkiraan_budget ?? null,
      catatan: data?.catatan ?? "",
      status: (data?.status as "draft" | "ditinjau" | "ditolak" | "diproses") ?? "draft",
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
        const u = await UserService.getAllUser();
        setUsers(u);
      } catch {}
      try {
        const p = await PelangganService.getAll();
        setPelanggan(p);
      } catch {}
    };
    fetchRefs();
  }, []);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const { mutateAsync, isPending } = useUpsertPermintaan(form, { onSuccess });

  const onSubmit = async (values: FormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    if (values.id_user != null) formData.append("id_user", String(values.id_user));
    if (values.id_pelanggan != null) formData.append("id_pelanggan", String(values.id_pelanggan));
    if (values.channel) formData.append("channel", values.channel);
    if (values.sumber) formData.append("sumber", values.sumber);
    if (values.tanggal_event) formData.append("tanggal_event", values.tanggal_event);
    if (values.lokasi_text) formData.append("lokasi_text", values.lokasi_text);
    if (values.perkiraan_budget != null) formData.append("perkiraan_budget", String(values.perkiraan_budget));
    if (values.catatan) formData.append("catatan", values.catatan);
    if (values.status) formData.append("status", values.status);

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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="id_user"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User (opsional)</FormLabel>
                <Select
                  value={field.value != null ? String(field.value) : undefined}
                  onValueChange={(val) => field.onChange(Number(val))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih user" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map((u) => (
                      <SelectItem key={u.id ?? String(u.username)} value={String(u.id)}>
                        {u.nama || u.username || `User ${u.id}`}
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
            name="id_pelanggan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pelanggan (opsional)</FormLabel>
                <Select
                  value={field.value != null ? String(field.value) : undefined}
                  onValueChange={(val) => field.onChange(Number(val))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih pelanggan" />
                  </SelectTrigger>
                  <SelectContent>
                    {pelanggan.map((p) => (
                      <SelectItem key={p.id ?? p.nama} value={String(p.id)}>
                        {p.nama}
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
            name="channel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Channel</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} placeholder="Misal: WhatsApp, Instagram" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="sumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sumber</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ""} placeholder="Misal: Ads, Referral" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormDatePicker control={form.control} name={"tanggal_event"} label="Tanggal Event" />

          <FormField
            control={form.control}
            name="perkiraan_budget"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Perkiraan Budget</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    value={field.value != null ? Number(field.value) : ("" as unknown as number)}
                    placeholder="0"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="lokasi_text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Lokasi</FormLabel>
              <FormControl>
                <Input {...field} value={field.value ?? ""} placeholder="Lokasi acara" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="ditinjau">Ditinjau</SelectItem>
                    <SelectItem value="ditolak">Ditolak</SelectItem>
                    <SelectItem value="diproses">Diproses</SelectItem>
                  </SelectContent>
                </Select>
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
