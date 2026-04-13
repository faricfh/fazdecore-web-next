"use client";

import { useEffect } from "react";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import Image from "next/image";
import { Galeri } from "@/types/galeri";
import { getColSpan } from "../utils/galeri-layout";

interface GaleriGridClientProps {
  listGaleri: Galeri[];
}

export default function GaleriGridClient({ listGaleri }: GaleriGridClientProps) {
  useEffect(() => {
    Fancybox.bind('[data-fancybox="galeri-grid"]', {
      Toolbar: {
        display: {
          left: [],
          middle: ["zoom", "thumbs", "fullscreen"],
          right: ["close"],
        },
      },
    });

    return () => {
      Fancybox.unbind('[data-fancybox="galeri-grid"]');
    };
  }, []);

  return (
    <div className="fd-galeri-grid">
      {listGaleri.map((item, i) => (
        <a
          key={item.id}
          href={item.url_gambar!}
          data-fancybox="galeri-grid"
          data-caption={`Galeri Fazdecore ${i + 1}`}
          className={`fd-galeri-item col-span-${getColSpan(i)} fd-img-placeholder`}
        >
          {item.url_gambar && (
            <Image
              src={item.url_gambar}
              alt={`Galeri Fazdecore ${i + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          )}
          <div className="fd-galeri-item__overlay">
            <span className="fd-galeri-item__label">Lihat Detail</span>
          </div>
        </a>
      ))}
    </div>
  );
}
