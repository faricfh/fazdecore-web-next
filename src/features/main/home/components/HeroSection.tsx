import Image from 'next/image'
import { Button } from '@/components/public-ui/Button'
import Link from 'next/link'
import { Pengaturan } from '@/types/pengaturan';
import PengaturanService from '@/features/admin/pengaturan/api/pengaturan.service';
import HubungiButton from "@/features/main/shared/components/HubungiButton";

export default async function HeroSection() {

  const pengaturan: Pengaturan = await PengaturanService.getDetailPengaturanAll();

  return (
    <section className="fd-hero">
      <div className="fd-hero__left">
        <div className="fd-hero__tag">Jasa Dekorasi Bandung</div>
        <h1 className="fd-hero__h1">
          Wujudkan Momen <em>Tak Terlupakan</em>
        </h1>
        <p className="fd-hero__sub">
          {pengaturan?.hero_content ||
            "Wujudkan acara yang berkelas dengan konsep dekorasi personal, tim profesional, dan hasil yang fotogenik untuk setiap momen penting Anda."}
        </p>
        <div className="flex gap-3">
          <Button asChild variant="dark">
            <Link href="/dekorasi">Lihat Katalog</Link>
          </Button>
          <HubungiButton className="fd-btn fd-btn--outline">Konsultasi Gratis</HubungiButton>
        </div>
      </div>

      <div className="fd-hero__right">
        <div className="fd-hero__img">
          <Image
            src="/images/decor1.jpg"
            alt="Dekorasi Elegan FazDecore"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="fd-hero__badge">
          <div className="fd-hero__badge-num">500+</div>
          <div className="fd-hero__badge-text">Acara berhasil didekorasi</div>
        </div>
      </div>
    </section>
  )
}
