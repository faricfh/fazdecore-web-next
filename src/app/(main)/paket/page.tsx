import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import PaketGrid from "@/features/main/paket/components/PaketGrid";
import CTASection from "@/components/public-ui/CTASection";
import BreadcrumbJsonLd from "@/features/main/seo/components/BreadcrumbJsonLd";

const PAGE_TITLE = "Paket Dekorasi Bandung Lengkap & Terjangkau";
const PAGE_DESCRIPTION =
  "Pilih paket dekorasi lengkap FazDecore di Bandung. Paket Basic hingga Premium untuk pernikahan, ulang tahun, khitanan, aqiqah, dan acara spesial lainnya dengan harga terjangkau.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "paket dekorasi bandung",
    "paket dekorasi murah bandung",
    "paket dekorasi pernikahan bandung",
    "paket dekorasi ulang tahun bandung",
    "paket dekorasi lengkap bandung",
    "harga paket dekorasi bandung",
    "paket dekorasi akad nikah bandung",
    "bundel dekorasi bandung",
    "jasa dekorasi bandung murah",
  ],
  alternates: { canonical: ABSOLUTE_URL("/paket") },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: ABSOLUTE_URL("/paket"),
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: "Paket Dekorasi FazDecore Bandung",
      },
    ],
  },
};

export default function PaketPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Paket Dekorasi", url: ABSOLUTE_URL("/paket") },
        ]}
      />
      <PageHero
        tag="Layanan Bundel"
        title={<>Paket Dekorasi <em className="italic text-fd-gold">FazDecore</em></>}
        subtitle="Paket lengkap yang sudah mencakup semua kebutuhan acara Anda. Hubungi kami untuk konsultasi gratis dan penawaran terbaik."
      />
      <PaketGrid />
      <CTASection
        title="Masih Ragu Pilih Paket Mana?"
        subtitle="Konsultasikan langsung dengan tim kami — gratis dan tanpa komitmen"
        buttonLabel="Konsultasi via WhatsApp"
      />
    </>
  );
}
