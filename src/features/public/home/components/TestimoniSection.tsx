import Link from 'next/link'
import { SectionTag } from '@/components/public-ui/SectionTag'
import { Button } from '@/components/public-ui/Button'
import { Suspense } from 'react'
import TestimoniContent from '../../testimoni/components/TestimoniContent'
import TestimoniCardSkeleton from '../../testimoni/components/TestimoniCardSkeleton'

export default function TestimoniSection() {

  return (
    <section className="fd-section fd-section--dark2">
      <SectionTag light>Testimoni</SectionTag>
      <h2 className="heading-display" style={{ fontSize: '2.25rem', color: 'var(--color-fd-cream)' }}>
        Kata Mereka <em>tentang</em> Kami
      </h2>

      <Suspense
        fallback={
          <div className="fd-testi-grid">
            {Array(3).fill(0).map((_, i) => (
              <TestimoniCardSkeleton key={i} />
            ))}
          </div>
        }
      >
        <TestimoniContent />
      </Suspense>

      <div className="text-center mt-8">
        <Button variant="outline" asChild>
          <Link href="/testimoni">Lihat Semua Ulasan →</Link>
        </Button>
      </div>
    </section>
  )
}
