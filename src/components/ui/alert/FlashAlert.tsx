"use client";

import { useEffect } from "react";
import { useFlashStore } from "@/stores/useFlashStore";
import Alert from "@/components/ui/alert/Alert";

export default function FlashAlert() {
  const { flash, clearFlash } = useFlashStore();

  useEffect(() => {
    if (flash) {
      const timeout = setTimeout(() => {
        clearFlash();
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [flash, clearFlash]);

  if (!flash) return null;

  return (
    <div className="mb-4">
      <Alert title={flash.title ?? ""} message={flash.message} variant={flash.type} />
    </div>
  );
}
