import Link from 'next/link'
import { SectionTag } from '@/components/public-ui/SectionTag'
import GaleriItemSkeleton from '../../galeri/components/GaleriItemSkeleton'
import { Suspense } from 'react'
import GaleriGrid from '../../galeri/components/GaleriGrid'

export default function GaleriSection() {
  const SKELETON_COUNT = 6

  return (
    <section className="fd-section">
      <div className="fd-section__header">
        <div>
          <SectionTag>Portofolio</SectionTag>
          <h2 className="heading-display" style={{ fontSize: '2.25rem' }}>
            Galeri <em>Karya</em> Kami
          </h2>
        </div>
        <Link href="/galeri" className="fd-section__link">
          Lihat Semua →
        </Link>
      </div>

      <Suspense fallback={
        <div className="fd-galeri-grid">
          {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <GaleriItemSkeleton key={i} index={i} />
          ))}
        </div>
      }>
        <GaleriGrid />
      </Suspense>
    </section>
  )
}
