import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import CTASection from "@/components/public-ui/CTASection";
import KatalogGrid from "@/features/main/dekorasi/components/KatalogGrid";

export const metadata: Metadata = {
  title: "Katalog Dekorasi Bandung",
  description:
    "Lihat katalog dekorasi FazDecore di Bandung. Filter berdasarkan kategori dan harga untuk menemukan paket yang tepat.",
  alternates: {
    canonical: ABSOLUTE_URL("/dekorasi"),
  },
  openGraph: {
    title: "Katalog Dekorasi Bandung",
    description:
      "Jelajahi koleksi dekorasi FazDecore dengan filter kategori dan budget untuk acara spesial Anda.",
    url: ABSOLUTE_URL("/dekorasi"),
    type: "website",
  },
};

export default async function DekorasiPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; page?: string }>;
}) {
  const { kategori, page } = await searchParams;

  return (
    <>
      <PageHero
        tag="Katalog Lengkap"
        title={<>Temukan Dekorasi <em className="italic text-fd-gold">Sesuai</em> Kebutuhan</>}
        subtitle="Gunakan filter kategori untuk menemukan paket dekorasi yang tepat untuk acara Anda."
      />
      <KatalogGrid
        kategori={kategori ?? "semua"}
        page={Number(page) || 1}
      />
      <CTASection
        title="Tidak Menemukan yang Dicari?"
        subtitle="Konsultasikan kebutuhan khusus Anda — kami bisa custom sesuai tema apapun"
        buttonLabel="Konsultasi Gratis"
      />
    </>
  );
}
