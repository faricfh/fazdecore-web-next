"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper/modules";
import { useEffect, useState } from "react";
import { Produk } from "@/types/produk";
import { SwiperOptions } from "swiper/types";
import ProdukItemSkeleton from "../../dekorasi/components/ProdukItemSkeleton";
import ProdukItem from "../../dekorasi/components/ProdukItem";

interface SwiperProdukProps {
  listProduk: Produk[];
  jumlahPlaceholder?: number;
  breakpoints?: {
    [width: number]: SwiperOptions;
    [ratio: string]: SwiperOptions;
  };
  classNameSwiper?: string;
  classNameSkeleton?: string;
}

export default function SwiperProduk({
  listProduk,
  jumlahPlaceholder = 3,
  breakpoints = {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
  classNameSwiper = "w-full",
  classNameSkeleton = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
}: SwiperProdukProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [instanceId] = useState(() => Math.random().toString(36).slice(2, 9));

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className={classNameSkeleton}>
        {Array(jumlahPlaceholder)
          .fill(null)
          .map((_, index) => (
            <ProdukItemSkeleton key={index} />
          ))}
      </div>
    );
  }

  if (!listProduk?.length) {
    return <p className="text-sm text-[#857562]">Belum ada produk untuk ditampilkan.</p>;
  }

  const prevClass = `swiper-button-prev-${instanceId}`;
  const nextClass = `swiper-button-next-${instanceId}`;
  const withControls = listProduk.length > 1;

  return (
    <Swiper
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={breakpoints}
      loop={withControls}
      pagination={withControls ? { clickable: true } : false}
      navigation={
        withControls
          ? {
              prevEl: `.${prevClass}`,
              nextEl: `.${nextClass}`,
            }
          : false
      }
      modules={[Pagination, Navigation]}
      className={classNameSwiper}
    >
      {listProduk.map((produk, index) => (
        <SwiperSlide key={produk.id ?? `${produk.slug}-${index}`}>
          <ProdukItem produk={produk} />
        </SwiperSlide>
      ))}

      {withControls && <div className={`swiper-button swiper-button-next ${nextClass}`} />}
      {withControls && <div className={`swiper-button swiper-button-prev ${prevClass}`} />}
    </Swiper>
  );
}
