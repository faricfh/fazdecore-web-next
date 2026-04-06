import ProdukService from "@features/admin/produk/api/produk.service";
import { formatRupiah } from "@/utils/currency";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ABSOLUTE_URL } from "@/constants/site";
import Link from "next/link";
import { SectionTag } from "@/components/public-ui/SectionTag";
import { Button } from "@/components/public-ui/Button";
import CTASection from "@/components/public-ui/CTASection";
import ViewTracker from "@/features/main/dekorasi/components/ViewTracker";
import ShareButtons from "@/features/main/dekorasi/components/ShareButtons";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const produk = await ProdukService.getDetailProdukBySlug(slug);
  if (!produk) {
    return { title: "Dekorasi Tidak Ditemukan" };
  }
  const stripHtml = (html?: string | null) =>
    html ? html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : undefined;
  const description = stripHtml(produk.deskripsi)?.slice(0, 160);
  const url = ABSOLUTE_URL(`/dekorasi/${slug}`);
  return {
    title: produk.nama ?? "Detail Dekorasi",
    description,
    alternates: { canonical: url },
    openGraph: {
      title: produk.nama ?? "Detail Dekorasi",
      description,
      url,
      type: "website",
      images: produk.url_gambar
        ? [{ url: produk.url_gambar, width: 1200, height: 630, alt: produk.nama ?? "Dekorasi" }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: produk.nama ?? "Detail Dekorasi",
      description,
      images: produk.url_gambar ? [produk.url_gambar] : undefined,
    },
  };
}

interface DekorasiDetailProps {
  params: Promise<{ slug: string }>;
}

export default async function DekorasiDetail({ params }: DekorasiDetailProps) {
  const { slug } = await params;

  const produk = await ProdukService.getDetailProdukBySlug(slug);

  if (!produk) {
    notFound();
  }

  return (
    <>
      <ViewTracker produkId={produk.id!} />
      {/* Breadcrumb */}
      <div className="fd-paket-detail-breadcrumb">
        <Link href="/dekorasi" className="fd-paket-detail-breadcrumb__back">
          ← Kembali ke Dekorasi
        </Link>
      </div>

      {/* Detail */}
      <section className="fd-produk-detail">
        {/* Gambar */}
        <div className="fd-produk-detail__img">
          {produk.url_gambar ? (
            <Image
              src={produk.url_gambar}
              alt={produk.nama ?? 'Dekorasi'}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          ) : (
            <div className="fd-img-placeholder" style={{ width: '100%', height: '100%' }}>
              <span className="fd-img-placeholder__icon" style={{ fontSize: '3rem' }}>💐</span>
            </div>
          )}
        </div>

        {/* Konten */}
        <div className="fd-produk-detail__content">
          {produk.nama_kategori && (
            <SectionTag>{produk.nama_kategori}</SectionTag>
          )}

          <h1 className="fd-produk-detail__title">{produk.nama}</h1>

          {/* Harga */}
          {produk.harga && (
            <div className="fd-produk-detail__price-wrap">
              <span className="fd-produk-detail__price-label">Mulai dari</span>
              <div className="fd-produk-detail__price">
                {formatRupiah(produk.harga!)}
              </div>
            </div>
          )}

          {/* Deskripsi */}
          {produk.deskripsi && (
            <p className="fd-produk-detail__desc">{produk.deskripsi}</p>
          )}

          {/* Jumlah dilihat */}
          {produk.jumlah_lihat != null && (
            <p className="fd-produk-detail__views">
              {produk.jumlah_lihat} kali dilihat
            </p>
          )}

          {/* Actions */}
          <div className="fd-produk-detail__actions">
            <Button variant="dark">Pesan Dekorasi Ini</Button>
            <Button variant="outline" asChild>
              <Link href="/dekorasi">Lihat Dekorasi Lain</Link>
            </Button>
          </div>

          <ShareButtons produk={produk} />

          <p className="fd-produk-detail__note">
            Harga dapat disesuaikan dengan kebutuhan dan lokasi acara Anda.
            Hubungi kami untuk penawaran terbaik.
          </p>
        </div>
      </section>

      <CTASection
        title="Tertarik dengan Dekorasi Ini?"
        subtitle="Konsultasi gratis · Survei lokasi · Custom sesuai budget"
        buttonLabel="Hubungi via WhatsApp"
      />
    </>
  )
}
