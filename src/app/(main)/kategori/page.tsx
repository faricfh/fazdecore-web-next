import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import KategoriGrid from "@/features/main/kategori/components/KategoriGrid";
import CTASection from "@/components/public-ui/CTASection";
import BreadcrumbJsonLd from "@/features/main/seo/components/BreadcrumbJsonLd";

const PAGE_TITLE = "Kategori Dekorasi Acara Bandung — Semua Jenis Acara";
const PAGE_DESCRIPTION =
  "Temukan kategori dekorasi FazDecore sesuai acara Anda: akad nikah, tunangan, ulang tahun, khitanan, aqiqah, corporate, dan berbagai momen spesial di Bandung.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "kategori dekorasi bandung",
    "dekorasi akad nikah bandung",
    "dekorasi tunangan bandung",
    "dekorasi ulang tahun bandung",
    "dekorasi khitanan bandung",
    "dekorasi aqiqah bandung",
    "dekorasi corporate bandung",
    "jenis dekorasi bandung",
    "tema dekorasi bandung",
  ],
  alternates: {
    canonical: ABSOLUTE_URL("/kategori"),
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: ABSOLUTE_URL("/kategori"),
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: "Kategori Dekorasi FazDecore Bandung",
      },
    ],
  },
};

export default function Kategori() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Kategori Dekorasi", url: ABSOLUTE_URL("/kategori") },
        ]}
      />
      <PageHero
        tag="Jelajahi Tema"
        title={<>Kategori Dekorasi <em className="italic text-fd-gold">yang Tersedia</em></>}
        subtitle="Pilih kategori acara untuk menemukan inspirasi dekorasi yang paling relevan dengan momen spesial Anda."
      />
      <KategoriGrid />
      <CTASection
        title="Tidak Menemukan Kategori yang Pas?"
        subtitle="Kami melayani custom dekorasi untuk tema apapun"
        buttonLabel="Konsultasi Gratis"
      />
    </>
  );
}
