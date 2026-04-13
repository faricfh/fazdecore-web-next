import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import TestimoniStats from "@/features/public/testimoni/components/TestimoniStats";
import TestimoniFullGrid from "@/features/public/testimoni/components/TestimoniFullGrid";
import CTASection from "@/components/public-ui/CTASection";
import PageHero from "@/components/public-ui/PageHero";
import BreadcrumbJsonLd from "@/features/public/seo/components/BreadcrumbJsonLd";

const PAGE_TITLE = "Testimoni Klien Jasa Dekorasi FazDecore Bandung";
const PAGE_DESCRIPTION =
  "Baca cerita dan ulasan langsung dari keluarga yang sudah mempercayakan dekorasi acara mereka ke FazDecore Bandung. Dari ulang tahun, aqiqah, hingga pernikahan.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "testimoni jasa dekorasi bandung",
    "review dekorasi bandung",
    "ulasan dekorasi fazdecore",
    "klien dekorasi bandung",
    "jasa dekorasi bandung",
    "pengalaman dekorasi keluarga bandung",
    "vendor dekorasi bandung",
  ],
  alternates: { canonical: ABSOLUTE_URL("/testimoni") },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: ABSOLUTE_URL("/testimoni"),
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: "Testimoni Klien FazDecore Bandung",
      },
    ],
  },
};

export default function TestimoniPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Testimoni Klien", url: ABSOLUTE_URL("/testimoni") },
        ]}
      />
      <PageHero
        tag="Ulasan Klien"
        title={<>Apa Kata <em className="italic text-fd-gold">Klien</em> FazDecore</>}
        subtitle="Review jujur dari semua klien yang sudah mempercayakan dekorasi acara spesial mereka kepada kami."
      />

      <section className="px-10 py-16">
        <TestimoniStats />
        <TestimoniFullGrid />
      </section>

      <CTASection
        title="Jadilah Bagian dari Cerita Kami"
        subtitle="Konsultasikan acara Anda sekarang, gratis dan tanpa komitmen."
      />
    </>
  );
}
