"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import type { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { useUpsertUser } from "@/features/admin/user/hooks/useUpsertUser";

type UserFormValues = {
  id?: number | null;
  nama: string;
  username: string;
  password?: string | null;
};

type Props = {
  user?: User | null;
  onClosed?: () => void;
};

export default function UserDialogForm({ user, onClosed }: Props) {
  const router = useRouter();
  const form = useForm<UserFormValues>({
    defaultValues: {
      id: user?.id ?? null,
      nama: user?.nama ?? "",
      username: user?.username ?? "",
      password: "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (user?.id) {
      form.setValue("id", user.id);
    }
  }, [user?.id, form]);

  const onSuccess = () => {
    onClosed?.();
    router.refresh();
  };

  const isEdit = Boolean(user?.id);
  const successMessage = isEdit ? "User berhasil diperbarui" : "User berhasil disimpan";
  const errorMessage = isEdit ? "Gagal memperbarui user" : "Gagal menyimpan user";

  const { mutateAsync, isPending } = useUpsertUser(form, {
    onSuccess,
    successMessage,
    errorMessage,
  });

  const onSubmit = async (values: UserFormValues) => {
    const formData = new FormData();
    if (values.id != null) formData.append("id", String(values.id));
    formData.append("nama", values.nama);
    formData.append("username", values.username);
    if (!values.id && values.password) {
      formData.append("password", values.password);
    }
    // Set role default Admin (1)
    formData.append("id_user_role", "1");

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
            name="username"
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
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Masukkan nama" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Masukkan username" autoComplete="username" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {!user?.id ? (
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Masukkan password"
                    autoComplete="new-password"
                    value={field.value ?? ""}
                    onChange={(e) => field.onChange(e.target.value)}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ) : null}

        <DialogFooter className="-mx-6 -mb-6 px-6 py-4 border-t items-center">
          <Button type="button" variant="outline" onClick={onClosed} disabled={isPending} className="w-full sm:w-auto">
            Batal
          </Button>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? "Menyimpan..." : user?.id ? "Simpan Perubahan" : "Simpan"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}