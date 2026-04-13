import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import PaketService from "@features/admin/paket/api/paket.service";
import { ABSOLUTE_URL, SITE_URL } from "@/constants/site";
import { Button } from "@/components/public-ui/Button";
import CTASection from "@/components/public-ui/CTASection";
import { SectionTag } from "@/components/public-ui/SectionTag";
import { formatRupiah } from "@/utils/currency";
import WhatsAppButton from "@/components/public-ui/WhatsAppButton";
import ProductJsonLd from "@/features/public/seo/components/ProductJsonLd";
import BreadcrumbJsonLd from "@/features/public/seo/components/BreadcrumbJsonLd";
import ImageWithLightbox from "@/components/public-ui/ImageWithLightbox";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const paket = await PaketService.getDetailPaketBySlug(slug);

  if (!paket) {
    return { title: "Paket Tidak Ditemukan" }
  };

  const title = `${paket.nama} | Paket Dekorasi Bandung oleh FazDecore`;
  const description = paket.deskripsi ?? `Paket dekorasi ${paket.nama} dari FazDecore Bandung. Harga bersahabat untuk acara spesial keluarga Anda.`;
  const url = ABSOLUTE_URL(`/paket/${slug}`);
  return {
    title,
    description,
    keywords: [
      paket.nama ?? "",
      "paket dekorasi bandung",
      "paket dekorasi lengkap bandung",
      "jasa dekorasi bandung",
      "dekorasi acara keluarga bandung",
      "sewa dekorasi bandung",
    ].filter(Boolean),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "id_ID",
      images: paket.url_gambar ? [{ url: paket.url_gambar, width: 1200, height: 630, alt: paket.nama ?? "Paket Dekorasi Bandung" }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: paket.url_gambar ? [paket.url_gambar] : undefined,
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

  const url = ABSOLUTE_URL(`/paket/${slug}`);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Paket Dekorasi", url: ABSOLUTE_URL("/paket") },
          { name: paket.nama ?? "Detail Paket", url },
        ]}
      />
      {paket.harga_min && (
        <ProductJsonLd
          name={paket.nama ?? "Paket Dekorasi Bandung"}
          url={url}
          description={paket.deskripsi ?? undefined}
          images={paket.url_gambar ? [paket.url_gambar] : []}
          category="Paket Dekorasi"
          offer={{ price: paket.harga_min, availability: "InStock" }}
        />
      )}
      {/* Breadcrumb */}
      <div className="fd-paket-detail-breadcrumb">
        <Link href="/paket" className="fd-paket-detail-breadcrumb__back">
          ← Kembali ke Paket
        </Link>
      </div>

      {/* Hero detail */}
      <section className="fd-paket-detail">
        {/* Gambar */}
        {paket.url_gambar ? (
          <ImageWithLightbox
            src={paket.url_gambar}
            alt={`Gambar paket ${paket.nama}`}
            groupName="paket-detail"
            wrapperClassName="fd-paket-detail__img"
            sizes="(max-width: 1024px) 100vw, 60vw"
          >
            {paket.is_featured && (
              <span className="fd-paket-detail__badge">Unggulan</span>
            )}
          </ImageWithLightbox>
        ) : (
          <div className="fd-paket-detail__img">
            <div className="fd-img-placeholder" style={{ width: '100%', height: '100%' }}>
              <span className="fd-img-placeholder__icon" style={{ fontSize: '3rem' }}>💐</span>
            </div>
            {paket.is_featured && (
              <span className="fd-paket-detail__badge">Unggulan</span>
            )}
          </div>
        )}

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
                  &nbsp;— {formatRupiah(paket.harga_max)}
                </span>
              )}
            </div>
          </div>

          {/* Deskripsi */}
          {paket.deskripsi && (
            <p className="fd-paket-detail__desc whitespace-pre-wrap">{paket.deskripsi}</p>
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
              <WhatsAppButton>
                Konsultasi Paket Ini
              </WhatsAppButton>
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
        title="Paket Ini Cocok untuk Acara Anda?"
        subtitle="Tanya dulu ke kami, konsultasi gratis dan kami bantu dari awal sampai hari H"
      />
    </>
  )
}
