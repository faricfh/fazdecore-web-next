"use client";

import type { ButtonHTMLAttributes } from "react";

interface WhatsAppButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  message?: string;
}

export default function WhatsAppButton({
  className,
  children = "Hubungi Kami",
  message = "Halo, saya tertarik dengan produk/layanan Anda. Bisa dibantu dengan informasi lebih lanjut terkait pemesanan dan detailnya? Terima kasih.",
  ...props
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const divWhatsapp = document.getElementById("settings.no_whatsapp") as HTMLInputElement | null;
    if (divWhatsapp?.textContent) {
      const linkWa = `https://wa.me/${divWhatsapp.textContent}?text=${encodeURIComponent(message)}`;
      window.open(linkWa, "_blank");
    }
  };

  return (
    <button onClick={handleClick} className={className} {...props}>
      {children}
    </button>
  );
}
