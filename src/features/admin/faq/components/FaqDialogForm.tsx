"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useUpsertFaq } from "@features/admin/faq/hooks/useUpsertFaq";
import type { Faq } from "@features/admin/faq/types";
import { useRouter } from "next/navigation";

type FaqFormValues = {
  root?: string;
  id?: number | null;
  pertanyaan: string;
  jawaban: string;
  urutan: number;
};

type Props = {
  faq?: Faq | null;
  defaultUrutan?: number;
  onClosed?: () => void;
};

export default function FaqDialogForm({ faq, defaultUrutan = 0, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<FaqFormValues>({
    defaultValues: {
      root: "",
      id: faq?.id ?? null,
      pertanyaan: faq?.pertanyaan ?? "",
      jawaban: faq?.jawaban ?? "",
      urutan: faq?.urutan ?? defaultUrutan,
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (faq?.id) form.setValue("id", faq.id);
  }, [faq?.id, form]);

  const isEdit = Boolean(faq?.id);

  const { mutateAsync, isPending } = useUpsertFaq(form, {
    onSuccess: () => {
      onClosed?.();
      router.refresh();
    },
    successMessage: isEdit ? "FAQ berhasil diperbarui" : "FAQ berhasil disimpan",
    errorMessage: isEdit ? "Gagal memperbarui FAQ" : "Gagal menyimpan FAQ",
  });

  const onSubmit = async (values: FaqFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("pertanyaan", values.pertanyaan);
    formData.append("jawaban", values.jawaban);
    formData.append("urutan", String(values.urutan));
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

        <FormField
          control={form.control}
          name="pertanyaan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pertanyaan <span className="text-destructive">*</span></FormLabel>
              <FormControl>
                <Input {...field} placeholder="Masukkan pertanyaan" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="jawaban"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Jawaban <span className="text-destructive">*</span></FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="Masukkan jawaban" rows={4} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="urutan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Urutan <span className="text-muted-foreground text-xs">(opsional)</span></FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={0}
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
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
            {isPending ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
