"use client";

import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DialogFooter } from "@/components/ui/AppDialog";
import type { User } from "@/types/user";
import { useResetPasswordUser } from "@/features/admin/user/hooks/useResetPasswordUser";
import type { SetPassword } from "@/features/admin/user/types/set-password";
import { useRouter } from "next/navigation";
import { useFlashStore } from "@/stores/useFlashStore";

type Props = {
  user: User;
  onClosed?: () => void;
};

export default function UserSetPasswordDialogForm({ user, onClosed }: Props) {
  const router = useRouter();
  const { setFlash } = useFlashStore();
  const form = useForm<SetPassword>({
    defaultValues: {
      password: "",
      password_confirmation: "",
    },
    mode: "onSubmit",
  });

  const onSuccess = () => {
    setFlash("success", "Berhasil", "Password berhasil diubah");
    onClosed?.();
    router.refresh();
  };

  const { mutateAsync, isPending } = useResetPasswordUser(form, { onSuccess });

  const onSubmit = async (values: SetPassword) => {
    const formData = new FormData();
    formData.append("id", String(user.id));
    formData.append("password", values.password ?? "");
    formData.append("password_confirmation", values.password_confirmation ?? "");

    try {
      await mutateAsync(formData);
    } catch { }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password"
                  placeholder="Masukkan password"
                  autoComplete="new-password"
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password_confirmation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password (Konfirmasi)</FormLabel>
              <FormControl>
                <Input type="password"
                  placeholder="Masukkan ulang password"
                  autoComplete="new-password"
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref} />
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
