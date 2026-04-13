"use client";

import { useEffect } from "react";
import { Fancybox } from "@fancyapps/ui";
import Image from "next/image";

interface ImageWithLightboxProps {
  src: string;
  alt: string;
}

export default function ImageWithLightbox({ src, alt }: ImageWithLightboxProps) {
  useEffect(() => {
    Fancybox.bind('[data-fancybox="produk-detail"]');
    return () => {
      Fancybox.unbind('[data-fancybox="produk-detail"]');
    };
  }, []);

  return (
    <a
      href={src}
      data-fancybox="produk-detail"
      data-caption={alt}
      className="fd-produk-detail__img"
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover object-top"
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <span className="fd-produk-detail__img-hint">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="11" y1="8" x2="11" y2="14" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
        Lihat penuh
      </span>
    </a>
  );
}
