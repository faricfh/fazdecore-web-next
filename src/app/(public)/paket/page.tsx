import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import PaketGrid from "@/features/public/paket/components/PaketGrid";
import CTASection from "@/components/public-ui/CTASection";
import BreadcrumbJsonLd from "@/features/public/seo/components/BreadcrumbJsonLd";

const PAGE_TITLE = "Paket Dekorasi Bandung Lengkap dan Terjangkau | FazDecore";
const PAGE_DESCRIPTION =
  "Pilih paket dekorasi FazDecore Bandung yang sudah lengkap. Tersedia untuk pernikahan, ulang tahun, khitanan, aqiqah, dan acara keluarga dengan harga bersahabat.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "paket dekorasi bandung",
    "paket dekorasi lengkap bandung",
    "paket dekorasi pernikahan bandung",
    "paket dekorasi ulang tahun bandung",
    "paket dekorasi akad nikah bandung",
    "paket dekorasi keluarga bandung",
    "paket dekorasi aqiqah bandung",
    "harga paket dekorasi bandung",
    "bundel dekorasi bandung",
    "jasa dekorasi bandung",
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
        title="Bingung Pilih Paketnya?"
        subtitle="Cerita dulu ke kami soal acaranya, nanti kami yang bantu carikan yang paling pas"
      />
    </>
  );
}
