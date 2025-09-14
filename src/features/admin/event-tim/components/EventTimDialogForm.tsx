"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useRouter } from "next/navigation";
import { EventTim } from "@/types/eventTim";
import EventTimService from "@features/admin/event-tim/api/eventTim.service";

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
  const form = useForm<FormValues>({
    defaultValues: {
      root: "",
      id: data?.id ?? null,
      id_event_acara: data?.id_event_acara ?? null,
      id_user: data?.id_user ?? null,
      peran: data?.peran ?? "",
    },
  });

  useEffect(() => { if (data?.id) form.setValue("id", data.id) }, [data?.id, form]);

  const onSubmit = async (values: FormValues) => {
    const fd = new FormData();
    if (values.id != null) fd.append("id", String(values.id));
    if (values.id_event_acara != null) fd.append("id_event_acara", String(values.id_event_acara));
    if (values.id_user != null) fd.append("id_user", String(values.id_user));
    if (values.peran) fd.append("peran", values.peran);
    try {
      await EventTimService.save(fd);
      onClosed?.();
      router.refresh();
    } catch {}
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="id_event_acara" render={({ field }) => (
            <FormItem>
              <FormLabel>ID Event Acara</FormLabel>
              <FormControl><Input type="number" {...field} value={field.value != null ? Number(field.value) : ("" as unknown as number)} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="id_user" render={({ field }) => (
            <FormItem>
              <FormLabel>ID User</FormLabel>
              <FormControl><Input type="number" {...field} value={field.value != null ? Number(field.value) : ("" as unknown as number)} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="peran" render={({ field }) => (
          <FormItem>
            <FormLabel>Peran</FormLabel>
            <FormControl><Input {...field} value={field.value ?? ""} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
          <Button type="button" variant="outline" onClick={onClosed} className="w-full sm:w-auto">Batal</Button>
          <Button type="submit" className="w-full sm:w-auto">{data?.id ? "Simpan Perubahan" : "Simpan"}</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

