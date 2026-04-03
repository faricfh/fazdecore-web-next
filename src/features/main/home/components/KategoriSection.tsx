import Link from 'next/link'
import { SectionTag } from '@/components/public-ui/SectionTag'
import KategoriService from '@/features/admin/kategori/api/kategori.service';

export default async function KategoriSection() {
  const { data: listKategori } = await KategoriService.getListKategori({
    perPage: 7,
  });

  return (
    <section className="fd-section">
      <div className="fd-section__header">
        <div>
          <SectionTag>Kategori</SectionTag>
          <h2 className="heading-display" style={{ fontSize: '2.25rem' }}>
            Pilih Tema <em>Sesuai</em> Acara
          </h2>
        </div>
        <Link href="/kategori" className="fd-section__link">
          Lihat Semua →
        </Link>
      </div>

      <div className="fd-kategori-grid">
        {listKategori?.map((kategori) => (
          <Link
            key={kategori.id}
            href={`/dekorasi?kategori=${kategori.slug}`}
            className="fd-kategori-card"
          >
            <div className="fd-kategori-card__img fd-img-placeholder">
              <span className="fd-img-placeholder__icon">💐</span>
            </div>
            <div className="fd-kategori-card__overlay">
              <p className="fd-kategori-card__name">{kategori.nama}</p>
              <p className="fd-kategori-card__sub">{kategori.jumlah_produk} desain tersedia</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
