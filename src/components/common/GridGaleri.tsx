"use client";

import { useEffect } from "react";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Galeri } from "@/types/galeri";
import Image from "next/image";

interface GridGaleriProps {
  listGaleri: Galeri[];
}

export default function GridGaleri({ listGaleri }: GridGaleriProps) {
  useEffect(() => {
    Fancybox.bind('[data-fancybox="gallery"]', {
      Toolbar: {
        display: {
          left: [],
          middle: ["zoom", "thumbs", "fullscreen"],
          right: ["close"],
        },
      },
    });

    return () => {
      Fancybox.unbind('[data-fancybox="gallery"]');
    };
  }, []);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
      {listGaleri?.map((galeri, index) => (
        <a
          key={index}
          href={galeri.url_gambar!}
          data-fancybox="gallery"
          data-caption={`Gambar ${index + 1}`}
          className="relative group overflow-hidden rounded-xl transition duration-300 border border-white/10 hover:border-gold/60"
        >
          <Image
            width={350}
            height={260}
            src={galeri.url_gambar!}
            alt={`Gallery Image ${index + 1}`}
            className="w-full h-40 sm:h-48 lg:h-64 object-cover transform transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-base font-medium flex items-center gap-2">
              Lihat
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
