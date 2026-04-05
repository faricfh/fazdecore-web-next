import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import PaketService from "@features/admin/paket/api/paket.service";
import { ABSOLUTE_URL } from "@/constants/site";
import { Button } from "@/components/public-ui/Button";
import CTASection from "@/features/main/shared/components/CTASection";
import { SectionTag } from "@/components/public-ui/SectionTag";
import { formatRupiah } from "@/utils/currency";
import HubungiButton from "@/features/main/shared/components/HubungiButton";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const paket = await PaketService.getDetailPaketBySlug(slug);

  if (!paket) {
    return { title: "Paket Tidak Ditemukan" }
  };

  return {
    title: `${paket.nama} — Paket Dekorasi FazDecore`,
    description: paket.deskripsi ?? `Detail paket dekorasi ${paket.nama} dari FazDecore Bandung.`,
    alternates: { canonical: ABSOLUTE_URL(`/paket/${slug}`) },
    openGraph: {
      title: `${paket.nama} — FazDecore`,
      description: paket.deskripsi ?? "",
      url: ABSOLUTE_URL(`/paket/${slug}`),
      images: paket.url_gambar ? [{ url: paket.url_gambar, alt: paket.nama ?? "" }] : [],
    },
  };
}

export default async function PaketDetailPage({ params }: Props) {
  const { slug } = await params;

  const paket = await PaketService.getDetailPaketBySlug(slug);

  if (!paket) {
    notFound()
  };

  const items = paket.items || [];

  return (
    <>
      {/* Breadcrumb */}
      <div className="fd-paket-detail-breadcrumb">
        <Link href="/paket" className="fd-paket-detail-breadcrumb__back">
          ← Kembali ke Paket
        </Link>
      </div>

      {/* Hero detail */}
      <section className="fd-paket-detail">
        {/* Gambar */}
        <div className="fd-paket-detail__img">
          {paket.url_gambar ? (
            <Image
              src={paket.url_gambar}
              alt={`Gambar paket ${paket.nama}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          ) : (
            <div className="fd-img-placeholder" style={{ width: '100%', height: '100%' }}>
              <span className="fd-img-placeholder__icon" style={{ fontSize: '3rem' }}>💐</span>
            </div>
          )}
          {paket.is_featured && (
            <span className="fd-paket-detail__badge">Unggulan</span>
          )}
        </div>

        {/* Konten */}
        <div className="fd-paket-detail__content">
          <SectionTag>Paket Dekorasi</SectionTag>

          <h1 className="fd-paket-detail__title">{paket.nama}</h1>

          {/* Harga */}
          <div className="fd-paket-detail__price-wrap">
            <span className="fd-paket-detail__price-label">Mulai dari</span>
            <div className="fd-paket-detail__price">
              {formatRupiah(paket.harga_min!)}
              {paket.harga_max && (
                <span className="fd-paket-detail__price-max">
                  &nbsp;— {paket.harga_max}
                </span>
              )}
            </div>
          </div>

          {/* Deskripsi */}
          {paket.deskripsi && (
            <p className="fd-paket-detail__desc">{paket.deskripsi}</p>
          )}

          {/* Items */}
          {items.length > 0 && (
            <div className="fd-paket-detail__items">
              <p className="fd-paket-detail__items-title">Yang Termasuk dalam Paket</p>
              <ul className="fd-paket-detail__items-list">
                {items.map(item => (
                  <li key={item.id} className="fd-paket-detail__item">
                    <span className="fd-paket-detail__item-check">✦</span>
                    {item.nama}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="fd-paket-detail__actions">
            <Button variant="dark" asChild>
              <HubungiButton>
                Konsultasi Paket Ini
              </HubungiButton>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/paket">Lihat Paket Lain</Link>
            </Button>
          </div>

          {/* Note */}
          <p className="fd-paket-detail__note">
            Harga dapat disesuaikan dengan kebutuhan dan lokasi acara Anda.
            Hubungi kami untuk penawaran terbaik.
          </p>
        </div>
      </section>

      <CTASection
        title="Tertarik dengan Paket Ini?"
        subtitle="Konsultasi gratis · Survei lokasi · Custom sesuai budget"
        buttonLabel="Hubungi via WhatsApp"
      />
    </>
  )
}
