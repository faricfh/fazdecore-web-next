"use client";

import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import { useLoginMutation } from "@/mutations/auth/useLoginMutation";
import React, { useState, FormEvent } from "react";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });

  const [isRedirecting, setIsRedirecting] = useState(false);

  const { isPending, mutate: loginProcess } = useLoginMutation(
    setErrors,
    setIsRedirecting
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    loginProcess(formData);
  };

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
        <div className="mb-5 sm:mb-8">
          <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
            Masuk
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Masukkan email dan kata sandi Anda untuk masuk.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label>
              Username <span className="text-error-500">*</span>
            </Label>
            <Input
              name="username"
              placeholder="Masukkan username Anda"
              type="text"
              autoComplete="username"
              error={Boolean(errors.username)}
            />
            {errors.username && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.username}
              </p>
            )}
          </div>

          <div>
            <Label>
              Kata Sandi <span className="text-error-500">*</span>
            </Label>
            <div className="relative">
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan kata sandi Anda"
                autoComplete="current-password"
                error={Boolean(errors.password)}
              />
              <span
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
              >
                {showPassword ? (
                  <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
                ) : (
                  <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
                )}
              </span>
            </div>
            {errors.password && (
              <p className="text-theme-xs text-error-500 mt-1.5">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Checkbox checked={isChecked} onChange={setIsChecked} />
            <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
              Ingatkan saya
            </span>
          </div>

          <Button
            type="submit"
            className="w-full"
            size="sm"
            disabled={isPending || isRedirecting}
          >
            {isRedirecting
              ? "Mengalihkan..."
              : isPending
              ? "Memproses..."
              : "Masuk"}
          </Button>
        </form>
      </div>
    </div>
  );
}
