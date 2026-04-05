import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/public-ui/Button'
import WhatsAppButton from '@/components/public-ui/WhatsAppButton'

export default function LayananHero() {
  return (
    <div className="fd-layanan-hero">
      <div className="fd-layanan-hero__left">
        <p className="fd-page-hero__tag">Layanan Kami</p>
        <h1 className="fd-page-hero__h1">
          Jasa Dekorasi <em>Profesional</em> Bandung
        </h1>
        <p className="fd-page-hero__sub">
          Dari konsultasi tema, pemilihan properti, hingga eksekusi dekorasi di lokasi Anda.
        </p>
        <div className="flex gap-3 mt-8">
          <Button variant="gold" asChild>
            <WhatsAppButton>Konsultasi Gratis</WhatsAppButton>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/paket">Lihat Paket</Link>
          </Button>
        </div>
      </div>

      <div className="fd-layanan-hero__right">
        <Image
          src="/images/decor1.jpg"
          alt="Layanan Dekorasi Profesional FazDecore"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}