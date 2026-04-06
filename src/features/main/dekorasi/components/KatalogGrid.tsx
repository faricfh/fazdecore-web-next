'use client'

import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import KatalogCardSkeleton from './KatalogCardSkeleton'
import { useQuery } from '@tanstack/react-query'
import KategoriService from '@/features/admin/kategori/api/kategori.service'
import ProdukService from '@/features/admin/produk/api/produk.service'
import { formatRupiah } from '@/utils/currency'
import { Pagination } from '@/components/public-ui/Pagination'
import Image from 'next/image'
import { EmptyState, ErrorState } from '@/components/public-ui/StateDisplay'
import { useRouter, useSearchParams } from 'next/navigation'
import FilterBarSkeleton from './FilterBarSkeleton'

export default function KatalogGrid() {

  const router = useRouter();
  const searchParams = useSearchParams();
  const currentKategori = searchParams?.get('kategori') ?? 'semua';

  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const activeFilter = currentKategori

  const handleFilterChange = (kategoriSlug: string | 'semua') => {
    setCurrentPage(1)
    router.push(`/dekorasi${kategoriSlug === 'semua' ? '' : `?kategori=${kategoriSlug}`}`);
  }

  const { data: listKategori, isLoading: isLoadingKategori, isError: isErrorKategori } = useQuery({
    queryKey: ['list-kategori'],
    queryFn: () => KategoriService.getAllKategori()
  })

  const { data: dataDekorasi, isLoading: isLoadingDekorasi, isError: isErrorDekorasi } = useQuery({
    queryKey: ['list-dekorasi', currentPage, currentKategori],
    queryFn: () => ProdukService.getListProduk({
      page: currentPage,
      perPage: ITEMS_PER_PAGE,
      kategori: currentKategori !== 'semua' ? currentKategori : undefined,
    })
  })

  const listDekorasi = dataDekorasi?.data ?? [];
  const totalDekorasi = dataDekorasi?.meta?.total ?? 0;

  return (
    <section className="fd-section">

      {isLoadingKategori
        ? <FilterBarSkeleton count={5} />
        : isErrorKategori
          ? <p className="fd-filter-bar__error">
            Filter kategori tidak tersedia
          </p>
          : (
            <div className="fd-filter-bar">
              <button
                onClick={() => handleFilterChange('semua')}
                className={cn('fd-filter-btn', activeFilter === 'semua' && 'active')}
              >
                Semua
              </button>
              {listKategori?.map(kategori => (
                <button
                  key={kategori.slug}
                  onClick={() => handleFilterChange(kategori.slug!)}
                  className={cn('fd-filter-btn', activeFilter === kategori.slug && 'active')}
                >
                  {kategori.nama}
                </button>
              ))}
            </div>
          )
      }


      {isLoadingDekorasi
        ? (
          <div className="fd-katalog-grid">
            {Array(ITEMS_PER_PAGE).fill(0).map((_, i) => (
              <KatalogCardSkeleton key={i} light />
            ))}
          </div>
        )
        : isErrorDekorasi
          ? (
            <ErrorState
              message="Terjadi kesalahan saat memuat dekorasi."
              onRetry={() => window.location.reload()}
            />
          )
          : listDekorasi.length === 0
            ? (
              <EmptyState
                title="Belum Ada Dekorasi"
                message="Belum ada dekorasi untuk kategori ini."
              />
            )
            : (
              <div className="fd-katalog-grid">
                {listDekorasi?.map(item => (
                  <Link
                    key={item.id}
                    href={`/dekorasi/${item.slug}`}
                    className="fd-katalog-card"
                  >
                    <div className="fd-katalog-card__img">
                      {item.url_gambar ? (
                        <Image
                          src={item.url_gambar!}
                          alt={item.nama ?? 'Dekorasi'}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="fd-img-placeholder" style={{ width: '100%', height: '100%' }}>
                          <span className="fd-img-placeholder__icon">💐</span>
                        </div>
                      )}
                    </div>
                    <div className="fd-katalog-card__body">
                      <div className="fd-katalog-card__badge">{item.nama_kategori}</div>
                      <p className="fd-katalog-card__name">{item.nama}</p>
                      <p className="fd-katalog-card__price">Mulai {formatRupiah(item.harga!)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )
      }

      {!isLoadingDekorasi && !isErrorDekorasi && (
        <Pagination
          totalItems={totalDekorasi}
          itemsPerPage={ITEMS_PER_PAGE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </section>
  )
}
