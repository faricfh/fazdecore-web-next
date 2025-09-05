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

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const {
    // showPassword,
    // setShowPassword,
    // isChecked,
    // setIsChecked,
    isRedirecting,
    setIsRedirecting,
  } = useLoginForm();

  const form = useForm<{ username: string; password: string }>({
    defaultValues: { username: "", password: "" },
    mode: "onSubmit",
  });

  const { isPending, mutate: loginProcess } = useLogin(
    form,
    setIsRedirecting
  );

  const onSubmit = (values: { username: string; password: string }) => {
    const formData = new FormData();
    formData.append("username", values.username);
    formData.append("password", values.password);
    loginProcess(formData);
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
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input {...field} />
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
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-col gap-3">
                  <Button type="submit" className="w-full" disabled={isPending || isRedirecting}>
                    {isRedirecting || isPending ? <Loader2Icon className="animate-spin" /> : null}
                    {isRedirecting ? "Mengalihkan..." : isPending ? "Memproses..." : "Masuk"}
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
