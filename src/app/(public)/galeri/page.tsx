import { Metadata } from "next";
import { ABSOLUTE_URL, SITE_LOGO, SITE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import GaleriGridFull from "@/features/public/galeri/components/GaleriGridFull";
import CTASection from "@/components/public-ui/CTASection";
import BreadcrumbJsonLd from "@/features/public/seo/components/BreadcrumbJsonLd";

const PAGE_TITLE = "Galeri Portofolio Dekorasi FazDecore Bandung";
const PAGE_DESCRIPTION =
  "Lihat langsung hasil karya dekorasi FazDecore Bandung. Portofolio nyata dari berbagai acara keluarga: ulang tahun, aqiqah, khitanan, akad nikah, dan lainnya.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "galeri dekorasi bandung",
    "portofolio dekorasi bandung",
    "foto dekorasi bandung",
    "contoh dekorasi bandung",
    "hasil karya dekorasi fazdecore",
    "inspirasi dekorasi ulang tahun bandung",
    "inspirasi dekorasi aqiqah bandung",
    "inspirasi dekorasi bandung",
    "dekorasi acara keluarga bandung",
  ],
  alternates: { canonical: ABSOLUTE_URL("/galeri") },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: ABSOLUTE_URL("/galeri"),
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: SITE_LOGO,
        width: 1200,
        height: 630,
        alt: "Galeri Karya Dekorasi FazDecore Bandung",
      },
    ],
  },
};

export default function GaleriPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Galeri Karya", url: ABSOLUTE_URL("/galeri") },
        ]}
      />
      <PageHero
        tag="Portofolio"
        title={<>Galeri <em>Karya</em> Kami</>}
        subtitle="Kumpulan dokumentasi dekorasi yang sudah kami kerjakan untuk berbagai acara spesial di Bandung dan sekitarnya."
      />
      <GaleriGridFull />
      <CTASection
        title="Suka dengan Karya Kami?"
        subtitle="Ceritakan acara Anda dan kami bantu wujudkan sesuai selera keluarga Anda"
      />
    </>
  )
}