"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useRouter } from "next/navigation";
import { EventTim } from "@/types/eventTim";
import { useUpsertEventTim } from "@/features/admin/event-tim/hooks/useUpsertEventTim";
import EventAcaraService from "@/features/admin/event-acara/api/eventAcara.service";
import UserService from "@/features/admin/user/api/user.service";
import { EventAcara } from "@/types/eventAcara";
import { User } from "@/types/user";
import Combobox from "@/components/form/Combobox";

type FormValues = {
  root?: string;
  id?: number | null;
  id_event_acara?: number | null;
  id_user?: number | null;
  peran?: string | null;
};

type Props = { data?: EventTim | null; onClosed?: () => void };

export default function EventTimDialogForm({ data, onClosed }: Props) {
  const router = useRouter();
  const [events, setEvents] = useState<EventAcara[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      id_event_acara: data?.id_event_acara ?? null,
      id_user: data?.id_user ?? null,
      peran: data?.peran ?? "",
    },
  });

  useEffect(() => {
    if (data?.id) form.setValue("id", data.id);
  }, [data?.id, form]);

  useEffect(() => {
    const fetchRefs = async () => {
      try {
        const ev = await EventAcaraService.getList({ page: 1, perPage: 100 });
        setEvents(ev.data ?? []);
      } catch {}
      try {
        const us = await UserService.getAllUser();
        setUsers(us);
      } catch {}
    };
    fetchRefs();
  }, []);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const isEdit = Boolean(data?.id);
  const successMessage = isEdit ? "Data tim berhasil diperbarui" : "Data tim berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui data tim" : "Gagal menyimpan data tim";

  const { mutateAsync, isPending } = useUpsertEventTim(form, {
    onSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: FormValues) => {
    const fd = new FormData();
    if (values.id != null) fd.append("id", String(values.id));
    if (values.id_event_acara != null) fd.append("id_event_acara", String(values.id_event_acara));
    if (values.id_user != null) fd.append("id_user", String(values.id_user));
    if (values.peran) fd.append("peran", values.peran);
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
            name="id_event_acara"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Event Acara</FormLabel>
                <FormControl>
                  <Combobox
                    value={field.value ?? null}
                    onChange={(v) => field.onChange(v as number | null)}
                    options={events.map((ev) => ({ value: ev.id ?? "", label: ev.judul ?? `Event ${ev.id}` }))}
                    placeholder="Pilih event acara"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="id_user"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User</FormLabel>
                <FormControl>
                  <Combobox
                    value={field.value ?? null}
                    onChange={(v) => field.onChange(v as number | null)}
                    options={users.map((u) => ({ value: u.id ?? "", label: u.nama || u.username || `User ${u.id}` }))}
                    placeholder="Pilih user"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="peran"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Peran</FormLabel>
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