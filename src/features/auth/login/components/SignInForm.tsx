"use client";

/*
// import Checkbox from "@/components/form/input/Checkbox";
import { Input } from "@/components/shadcn/ui/input";
import { Button } from "@/components/shadcn/ui/button";
import { PasswordInput } from "@/components/shadcn/ui/password-input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shadcn/ui/form";
import { useLogin } from "@/features/auth/login/hooks/useLogin";
import { useForm } from "react-hook-form";
import { useLoginForm } from "../hooks/useLoginForm";

export default function SignInForm() {
  const {
    // showPassword,
    // setShowPassword,
    // isChecked,
    // setIsChecked,
    errors,
    setErrors,
    isRedirecting,
    setIsRedirecting,
  } = useLoginForm();

  const form = useForm<{ username: string; password: string }>({
    defaultValues: { username: "", password: "" },
    mode: "onSubmit",
  });

  const { isPending, mutate: loginProcess } = useLogin(
    setErrors,
    setIsRedirecting
  );

  const onSubmit = (values: { username: string; password: string }) => {
    const formData = new FormData();
    formData.append("username", values.username);
    formData.append("password", values.password);
    loginProcess(formData);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-3">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Username <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Masukkan username Anda"
                  type="text"
                  autoComplete="username"
                />
              </FormControl>
              <FormMessage>{errors.username}</FormMessage>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="relative">
              <FormLabel>
                Password <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <PasswordInput
                  {...field}
                  placeholder="Masukkan password Anda"
                  autoComplete="current-password"
                />
              </FormControl>
              <FormMessage>{errors.password}</FormMessage>
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isPending || isRedirecting} className="mt-2">
          {isRedirecting ? "Mengalihkan..." : isPending ? "Memproses..." : "Masuk"}
        </Button>
      </form>
    </Form>
  );
}
*/