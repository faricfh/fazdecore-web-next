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
    </a>
  );
}
