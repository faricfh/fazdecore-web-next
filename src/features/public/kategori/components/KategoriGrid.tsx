import Image from 'next/image'
import { ErrorState } from '@/components/public-ui/StateDisplay'
import KategoriService from '@/features/admin/kategori/api/kategori.service'
import Link from 'next/link'

export default async function KategoriGrid() {
  try {
    const listKategori = await KategoriService.getAllKategori()

    return (
      <section className="fd-section">
        <div className="fd-kp-grid">
          {listKategori.map(kategori => (
            <Link
              key={kategori.id}
              href={`/dekorasi?kategori=${kategori.slug}`}
              className="fd-kp-card"
            >
              <div className="fd-kp-card__img">
                {kategori.url_gambar ? (
                  <Image
                    src={kategori.url_gambar}
                    alt={kategori.nama ?? 'Kategori'}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                ) : (
                  <div className="fd-img-placeholder" style={{ width: '100%', height: '100%' }}>
                    <span className="fd-img-placeholder__icon" style={{ fontSize: '2.75rem' }}>💐</span>
                  </div>
                )}
              </div>
              <div className="fd-kp-card__overlay">
                <p className="fd-kp-card__name">
                  {kategori.nama!.split(' ')[0]}{' '}
                  <em>{kategori.nama!.split(' ').slice(1).join(' ')}</em>
                </p>
                <p className="fd-kp-card__count">{kategori.jumlah_produk ?? 0} dekorasi tersedia</p>
              </div>
              <span className="fd-kp-card__arrow">→</span>
            </Link>
          ))}
        </div>
      </section>
    )
  } catch (error) {
    console.error('Error fetching kategori:', error)
    return (
      <ErrorState
        message="Terjadi kesalahan saat memuat kategori."
        onRetry={() => window.location.reload()}
      />
    )
  }
}