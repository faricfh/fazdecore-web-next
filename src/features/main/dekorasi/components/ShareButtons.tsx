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

  const shareText = `Lihat dekorasi ${produk.nama} dengan harga ${formatRupiah(
    produk.harga!
  )}`;

  return (
    <div className="mt-8 flex space-x-4">
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          shareLink
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition duration-300 ease-in-out"
        aria-label="Share on Facebook"
      >
        <FacebookIcon className="h-6 w-6" />
      </a>
      <a
        href={`https://www.instagram.com/?url=${encodeURIComponent(shareLink)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-3 rounded-full hover:from-pink-600 hover:to-purple-700 transition duration-300 ease-in-out"
        aria-label="Share on Instagram"
      >
        <InstagramIcon className="h-6 w-6" />
      </a>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(
          shareText
        )}%20${encodeURIComponent(shareLink)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition duration-300 ease-in-out"
        aria-label="Share on WhatsApp"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
