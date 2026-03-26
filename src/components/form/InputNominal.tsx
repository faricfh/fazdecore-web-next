"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface InputNominalProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "defaultValue"> {
  value?: string | number | null;
  onChange?: (raw: string) => void;
}

export function formatNominal(value: string | number): string {
  return String(value).replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function cleanNominal(value: string): string {
  return value.replace(/\./g, "");
}

export default function InputNominal({
  value,
  onChange,
  className,
  ...rest
}: InputNominalProps) {
  const [display, setDisplay] = useState(() =>
    value != null && value !== "" ? formatNominal(value) : ""
  );

  useEffect(() => {
    setDisplay(value != null && value !== "" ? formatNominal(value) : "");
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    setDisplay(raw ? formatNominal(raw) : "");
    if (onChange) onChange(raw);
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      value={display}
      onChange={handleChange}
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...rest}
    />
  );
}
