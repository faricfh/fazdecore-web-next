"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper/modules";
import { useEffect, useState } from "react";
import { Produk } from "@/types/produk";
import ProdukItem from "../common/ProdukItem";
import ProdukItemSkeleton from "../common/ProdukItemSkeleton";
import { SwiperOptions } from "swiper/types";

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
  classNameSwiper = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3",
  classNameSkeleton = "grid grid-cols-1 sm:grid-cols-2 grid-rows-1 lg:grid-cols-3 gap-5",
}: SwiperProdukProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return !isMounted ? (
    <div className={classNameSkeleton}>
      {Array(jumlahPlaceholder)
        .fill(null)
        .map((_, index) => (
          <ProdukItemSkeleton key={index} />
        ))}
    </div>
  ) : (
    <Swiper
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={breakpoints}
      loop={true}
      pagination={{ clickable: true }}
      navigation={{
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next",
      }}
      modules={[Pagination, Navigation]}
      className={classNameSwiper}
      style={{ display: "grid" }}
    >
      {listProduk &&
        listProduk.map((produk, index) => {
          return (
            <SwiperSlide key={index}>
              <ProdukItem produk={produk} />
            </SwiperSlide>
          );
        })}
      <div className="swiper-button swiper-button-next"></div>
      <div className="swiper-button swiper-button-prev"></div>
    </Swiper>
  );
}
