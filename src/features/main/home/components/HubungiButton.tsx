"use client";

import type { ButtonHTMLAttributes } from "react";

interface HubungiButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export default function HubungiButton({
  className,
  children = "Hubungi Kami",
  ...props
}: HubungiButtonProps) {
  const handleClick = () => {
    const input = document.getElementById("wa-link") as HTMLInputElement | null;
    if (input?.value) {
      window.open(input.value, "_blank");
    }
  };

  return (
    <button onClick={handleClick} className={className} {...props}>
      {children}
    </button>
  );
}
