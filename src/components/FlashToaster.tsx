"use client";

import { useEffect } from "react";
import { toast } from "sonner";

import { useFlashStore } from "@/stores/useFlashStore";

type ToastFn = (message: string, data?: { description?: string }) => string | number;

const toastByType: Record<"success" | "error" | "info" | "warning", ToastFn> = {
  success: (message, data) => toast.success(message, data),
  error: (message, data) => toast.error(message, data),
  info: (message, data) => toast.info(message, data),
  warning: (message, data) => toast.warning(message, data),
};

export function FlashToaster() {
  const flash = useFlashStore((state) => state.flash);
  const clearFlash = useFlashStore((state) => state.clearFlash);

  useEffect(() => {
    if (!flash) return;

    const title = flash.title ?? flash.message;
    const description = flash.title ? flash.message : undefined;
    const showToast = toastByType[flash.type] ?? toast;

    showToast(title, description ? { description } : undefined);
    clearFlash();
  }, [flash, clearFlash]);

  return null;
}