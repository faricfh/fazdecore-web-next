"use client";

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { useLogin } from "@/features/auth/login/hooks/useLogin";
import { useForm } from "react-hook-form";
import { useLoginForm } from "../hooks/useLoginForm";
import { Loader2Icon } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { PasswordInput } from "./PasswordInput";

type LoginFormValues = { username: string; password: string; root?: string };

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const {
    showPassword,
    setShowPassword,
  } = useLoginForm();

  const form = useForm<LoginFormValues>({
    defaultValues: { username: "", password: "", root: "" },
    mode: "onSubmit",
  });

  const router = useRouter();
  const { mutateAsync: loginProcess } = useLogin(form);

  const onSubmit = async (values: { username: string; password: string }) => {
    const formData = new FormData();
    formData.append("username", values.username);
    formData.append("password", values.password);
    try {
      await loginProcess(formData);
      router.replace(ROUTES.ADMIN.DASHBOARD);
    } catch {
      // console.table(e)
    }
  };


  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Masuk ke Akun Anda</CardTitle>
          <CardDescription>
            Masukkan nama pengguna Anda di bawah ini untuk masuk ke akun.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="flex flex-col gap-6">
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
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input {...field} autoComplete="username" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <PasswordInput
                          {...field}
                          autoComplete="current-password"
                          showPassword={showPassword}
                          onToggle={() => setShowPassword(!showPassword)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-col gap-3">
                  <Button type="submit" className="w-full" disabled={form.formState.isSubmitting || form.formState.isSubmitSuccessful}>
                    {form.formState.isSubmitting || form.formState.isSubmitSuccessful ? <Loader2Icon className="animate-spin" /> : null}
                    {form.formState.isSubmitting ? "Memproses..." : null}
                    {form.formState.isSubmitSuccessful ? "Mengalihkan..." : null}
                    {!form.formState.isSubmitting && !form.formState.isSubmitSuccessful ? "Masuk" : null}
                  </Button>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
