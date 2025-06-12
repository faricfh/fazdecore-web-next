"use client";

import { useState, useEffect } from "react";

interface InputRupiahProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  defaultValue?: string | number;
  onValueChange?: (value: string) => void;
}

function formatRupiah(value: string): string {
  return value.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function cleanRupiah(value: string): string {
  return value.replace(/\./g, "");
}

export default function InputRupiah({
  name,
  defaultValue = "",
  onValueChange,
  ...rest
}: InputRupiahProps) {
  const [displayValue, setDisplayValue] = useState("");

  useEffect(() => {
    if (defaultValue) {
      const valStr =
        typeof defaultValue === "number"
          ? defaultValue.toString()
          : defaultValue;
      setDisplayValue(formatRupiah(valStr.replace(/\D/g, "")));
    }
  }, [defaultValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    const formatted = formatRupiah(raw);
    setDisplayValue(formatted);
    if (onValueChange) onValueChange(raw);
  };

  return (
    <>
      <input
        type="text"
        inputMode="numeric"
        name={name + "_display"}
        value={displayValue}
        onChange={handleChange}
        {...rest}
      />
      <input type="hidden" name={name} value={cleanRupiah(displayValue)} />
    </>
  );
}
