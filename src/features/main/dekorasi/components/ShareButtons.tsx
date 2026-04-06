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

const shareItems = [
  {
    key: 'facebook',
    label: 'Facebook',
    icon: FacebookIcon,
    getHref: (link: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`,
  },
  // {
  //   key: 'instagram',
  //   label: 'Instagram',
  //   icon: InstagramIcon,
  //   getHref: (link: string) =>
  //     `https://www.instagram.com/?url=${encodeURIComponent(link)}`,
  // },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    icon: WhatsAppIcon,
    getHref: (link: string, text: string) =>
      `https://wa.me/?text=${encodeURIComponent(text)}%20${encodeURIComponent(link)}`,
  },
]

export default function ShareButtons({ produk }: ShareButtonsProps) {
  const [shareLink, setShareLink] = useState<string>('')

  useEffect(() => {
    setShareLink(`${window.location.origin}/dekorasi/${produk.slug}`)
  }, [produk.slug])

  const shareText = `Lihat dekorasi ${produk.nama} dengan harga ${formatRupiah(produk.harga!)}`

  return (
    <div className="fd-share">
      <p className="fd-share__label">Bagikan</p>
      <div className="fd-share__buttons">
        {shareItems.map(({ key, label, icon: Icon, getHref }) => (
          <a
            key={key}
            href={getHref(shareLink, shareText)}
            target="_blank"
            rel="noopener noreferrer"
            className="fd-share__btn"
            aria-label={`Share on ${label}`}
          >
            <Icon width={16} height={16} />
          </a>
        ))}
      </div>
    </div>
  )
}