"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import Combobox from "@/components/form/Combobox";
import FormDatePicker from "@/components/form/FormDatePicker";
import { Button } from "@/components/ui/Button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import PelangganService from "@/features/admin/pelanggan/api/pelanggan.service";
import { useUpsertPermintaan } from "@/features/admin/permintaan/hooks/useUpsertPermintaan";
// import UserService from "@/features/admin/user/api/user.service";
import type { Pelanggan } from "@/types/pelanggan";
import type { Permintaan } from "@/types/permintaan";
import { Textarea } from "@/components/ui/Textarea";
// import type { User } from "@/types/user";

const DEFAULT_REDIRECT = "/admin/permintaan";

type FormValues = {
  root?: string;
  id?: number | null;
  id_user?: number | null;
  id_pelanggan?: number | null;
  channel?: string | null;
  sumber?: string | null;
  tanggal_event?: string | null;
  lokasi_text?: string | null;
  perkiraan_budget?: number | null;
  catatan?: string | null;
  status: "draft" | "ditinjau" | "ditolak" | "diproses";
};

type Props = {
  data?: Permintaan | null;
  redirectPath?: string;
  onCancel?: () => void;
};

export default function PermintaanForm({ data, redirectPath = DEFAULT_REDIRECT, onCancel }: Props) {
  const router = useRouter();
  // const [users, setUsers] = useState<User[]>([]);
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
      // try {
      //   const u = await UserService.getAllUser();
      //   setUsers(u);
      // } catch {}
      try {
        const p = await PelangganService.getAll();
        setPelanggan(p);
      } catch {}
    };

    fetchRefs();
  }, []);

  const handleSuccess = () => {
    router.push(redirectPath);
    router.refresh();
  };

  const isEdit = Boolean(data?.id);
  const successMessage = isEdit ? "Permintaan berhasil diperbarui" : "Permintaan berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui permintaan" : "Gagal menyimpan permintaan";

  const { mutateAsync, isPending } = useUpsertPermintaan(form, {
    onSuccess: handleSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: FormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    // if (values.id_user != null) formData.append("id_user", String(values.id_user));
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
          {/* <FormField
            control={form.control}
            name="id_user"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User (opsional)</FormLabel>
                <FormControl>
                  <Combobox
                    value={field.value ?? null}
                    onChange={(v) => field.onChange(v as number | null)}
                    options={users.map((u) => ({ value: u.id ?? "", label: u.nama ?? `User ${u.id}` }))}
                    placeholder="Pilih user"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          <FormField
            control={form.control}
            name="id_pelanggan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pelanggan (opsional)</FormLabel>
                <FormControl>
                  <Combobox
                    value={field.value ?? null}
                    onChange={(v) => field.onChange(v as number | null)}
                    options={pelanggan.map((p) => ({ value: p.id ?? "", label: p.nama ?? `Pelanggan ${p.id}` }))}
                    placeholder="Pilih pelanggan"
                  />
                </FormControl>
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

          <FormDatePicker control={form.control} name="tanggal_event" label="Tanggal Event" />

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
        </div>

        <FormField
          control={form.control}
          name="catatan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan</FormLabel>
              <FormControl>
                <Textarea {...field} value={field.value ?? ""} placeholder="Catatan tambahan" />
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
                <Combobox
                  value={field.value}
                  onChange={(v) => field.onChange(String(v ?? ""))}
                  options={[
                    { value: "draft", label: "Draft" },
                    { value: "ditinjau", label: "Ditinjau" },
                    { value: "ditolak", label: "Ditolak" },
                    { value: "diproses", label: "Diproses" },
                  ]}
                  placeholder="Pilih status"
                />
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