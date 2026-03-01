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
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {listGaleri?.map((galeri, index) => (
        <a
          key={index}
          href={galeri.url_gambar!}
          data-fancybox="gallery"
          data-caption={`Gambar ${index + 1}`}
          className="group relative aspect-square overflow-hidden rounded-2xl border border-[#eadfcf] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_-24px_rgb(80_56_26_/_0.7)]"
        >
          <Image
            width={500}
            height={500}
            src={galeri.url_gambar!}
            alt={`Gallery Image ${index + 1}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#201509]/55 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#533d22] opacity-0 transition group-hover:opacity-100">
            Lihat Detail
          </div>
        </a>
      ))}
    </div>
  );
}
