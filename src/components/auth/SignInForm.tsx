"use client";

import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import AuthService from "@/services/AuthService";
import { useAuthStore } from "@/stores/useAuthStore";
import { AppError } from "@/types/app";
import { AuthLogin, AuthLoginError } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { FormEvent, useState } from "react";

export default function SignInForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });

  const { login } = useAuthStore();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    loginProcess(formData);
  };

  const { isPending, mutate: loginProcess } = useMutation({
    mutationFn: async (formData: FormData) => {
      const data = await AuthService.login(formData);
      return data;
    },
    onSuccess: (data) => {
      setErrors({
        username: "",
        password: "",
      });

      const _data = data as AuthLogin
      const { access_token, user } = _data;
      login({ token: access_token!, user: user! });

      router.push("/dashboard");
      console.log(data);
    },
    onError: (error, variables, context) => {
      const _error = error as AppError;
      if (_error?.status == 422) {
        const _errorData = _error.data as AuthLoginError;
        setErrors({
          username: _errorData.errors?.username?.[0] || "",
          password: _errorData.errors?.password?.[0] || "",
        });
      } else if (_error?.status == 401) {
        setErrors({
          username: "",
          password: _error.message || "",
        });
      } else {
        throw _error;
      }
    },
  });

  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full">
      <div className="w-full max-w-md sm:pt-10 mx-auto mb-5">
        <button
          type="button"
          onClick={() => (window.location.href = "/")}
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon />
          Kembali ke Beranda
        </button>
      </div>
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Masuk
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Masukkan email dan kata sandi Anda untuk masuk.
            </p>
          </div>
          <div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <Label>
                    Username <span className="text-error-500">*</span>{" "}
                  </Label>
                  <Input
                    name="username"
                    placeholder="Masukkan username Anda"
                    type="text"
                    autoComplete="username"
                    error={!!errors.username}
                  />
                  <p className="text-theme-xs text-error-500 mt-1.5">
                    {errors && errors.username}
                  </p>
                </div>
                <div>
                  <Label>
                    Kata Sandi <span className="text-error-500">*</span>{" "}
                  </Label>
                  <div className="relative">
                    <Input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Masukkan kata sandi Anda"
                      autoComplete="current-password"
                      error={!!errors.password}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
                      )}
                    </span>
                  </div>
                  <p className="text-theme-xs text-error-500 mt-1.5">
                    {errors && errors.password}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox checked={isChecked} onChange={setIsChecked} />
                    <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
                      Ingatkan saya
                    </span>
                  </div>
                </div>
                <div>
                  <Button className="w-full" size="sm" disabled={isPending}>
                    {isPending ? "Memproses..." : "Masuk"}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
