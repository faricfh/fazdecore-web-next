"use client";

import FacebookIcon from "@/shared/icons/FacebookIcon";
import InstagramIcon from "@/shared/icons/InstagramIcon";
import WhatsAppIcon from "@/shared/icons/WhatsAppIcon";
import { Produk } from "@/types/produk";
import { formatRupiah } from "@/utils/currency";
import { useEffect, useState } from "react";

export interface ShareButtonsProps {
  produk: Produk;
}

export default function ShareButtons({ produk }: ShareButtonsProps) {
  const [shareLink, setShareLink] = useState<string>("");

  useEffect(() => {
    setShareLink(`${window.location.origin}/dekorasi/${produk.slug}`);
  }, [produk.slug]);

  const shareText = `Lihat dekorasi ${produk.nama} dengan harga ${formatRupiah(produk.harga!)}`;

  return (
    <div className="mt-8 flex items-center gap-3">
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareLink)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ded4c3] bg-white text-[#6e5637] transition hover:bg-[#f8f2e7]"
        aria-label="Share on Facebook"
      >
        <FacebookIcon width={18} height={18} />
      </a>
      <a
        href={`https://www.instagram.com/?url=${encodeURIComponent(shareLink)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ded4c3] bg-white text-[#6e5637] transition hover:bg-[#f8f2e7]"
        aria-label="Share on Instagram"
      >
        <InstagramIcon width={18} height={18} />
      </a>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(shareText)}%20${encodeURIComponent(shareLink)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ded4c3] bg-white text-[#6e5637] transition hover:bg-[#f8f2e7]"
        aria-label="Share on WhatsApp"
      >
        <WhatsAppIcon width={18} height={18} />
      </a>
    </div>
  );
}
