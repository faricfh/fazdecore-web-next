'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Fancybox } from '@fancyapps/ui'
import '@fancyapps/ui/dist/fancybox/fancybox.css'
import { Pagination } from '@/components/public-ui/Pagination'
import { EmptyState, ErrorState } from '@/components/public-ui/StateDisplay'
import GaleriService from '@/features/admin/galeri/api/galeri.service'
import { useQuery } from '@tanstack/react-query'
import SkeletonGaleriFullGrid from './SkeletonGaleriFullGrid'


export default function GaleriGridFull() {
  const ITEMS_PER_PAGE = 20
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    Fancybox.bind('[data-fancybox="galeri-full-grid"]', {
      Toolbar: {
        display: {
          left: [],
          middle: ["zoom", "thumbs", "fullscreen"],
          right: ["close"],
        },
      },
    });

    return () => {
      Fancybox.unbind('[data-fancybox="galeri-full-grid"]');
    };
  }, []);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["list-galeri", currentPage],
    queryFn: () =>
      GaleriService.getListGaleri({
        page: currentPage,
        perPage: ITEMS_PER_PAGE,
      }),
  });

  const listGaleri = data?.data ?? [];
  const totalItems = data?.meta?.total ?? 0;

  if (isLoading) {
    return (
      <div className="fd-section">
        <SkeletonGaleriFullGrid count={ITEMS_PER_PAGE} />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="fd-section">
        <ErrorState
          message="Terjadi kesalahan saat memuat galeri."
          onRetry={() => window.location.reload()}
        />
      </div>
    )
  }

  if (listGaleri.length === 0) {
    return (
      <div className="fd-section">
        <EmptyState
          title="Belum Ada Foto"
          message="Belum ada foto galeri tersedia saat ini."
        />
      </div>
    )
  }

  return (
    <section className="fd-section">
      <div className="fd-galeri-full-grid">
        {listGaleri.map((item, i) => {
          if (!item.url_gambar) return null;

          return (
            <a
              key={item.id}
              href={item.url_gambar}
              data-fancybox="galeri-full-grid"
              data-caption={`Galeri FazDecore ${i + 1}`}
              className="fd-galeri-full-item"
            >
              <Image
                src={item.url_gambar}
                alt={'Galeri FazDecore ' + (i + 1)}
                width={800}
                height={600}
                className="w-full h-auto block"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="fd-galeri-item__overlay">
                <span className="fd-galeri-item__label">Lihat Detail</span>
              </div>
            </a>
          );
        })}
      </div>

      <Pagination
        totalItems={totalItems}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </section>
  )
}