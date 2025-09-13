"use client";

import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import { useSaveGaleri } from "@features/admin/galeri/hooks/useSaveGaleri";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

type GaleriFormValues = {
  root?: string;
  gambar?: File | null;
};

type Props = {
  onClosed?: () => void;
};

export default function GaleriDialogForm({ onClosed }: Props) {
  const router = useRouter();
  const form = useForm<GaleriFormValues>({
    defaultValues: {
      root: "",
      gambar: null,
    },
    mode: "onSubmit",
  });

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const { mutateAsync, isPending } = useSaveGaleri(form, { onSuccess });

  const onSubmit = async (values: GaleriFormValues) => {
    const formData = new FormData();

    if (values.gambar instanceof File) {
      formData.append("gambar", values.gambar);
    }

    try {
      await mutateAsync(formData);
    } catch { }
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
          name="gambar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gambar</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    field.onChange(file);
                  }}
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
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

