import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import KategoriGrid from "@/features/main/kategori/components/KategoriGrid";
import CTASection from "@/features/main/shared/components/CTASection";

export const metadata: Metadata = {
  title: "Kategori Dekorasi Acara Bandung",
  description:
    "Jelajahi kategori dekorasi FazDecore untuk akad, tunangan, ulang tahun, dan berbagai acara spesial di Bandung.",
  alternates: {
    canonical: ABSOLUTE_URL("/kategori"),
  },
  openGraph: {
    title: "Kategori Dekorasi Acara Bandung",
    description:
      "Temukan kategori dekorasi berdasarkan jenis acara agar lebih cepat memilih konsep yang sesuai.",
    url: ABSOLUTE_URL("/kategori"),
    type: "website",
  },
};

export default function Kategori() {
  return (
    <>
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
