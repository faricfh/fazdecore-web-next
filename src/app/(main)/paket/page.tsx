import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";
import PageHero from "@/components/public-ui/PageHero";
import PaketGrid from "@/features/main/paket/components/PaketGrid";
import CTASection from "@/features/main/shared/components/CTASection";

export const metadata: Metadata = {
  title: "Paket Dekorasi Bandung — FazDecore",
  description:
    "Pilih paket dekorasi lengkap FazDecore di Bandung. Paket Basic, Silver, hingga Premium untuk segala jenis acara dengan harga terjangkau.",
  alternates: { canonical: ABSOLUTE_URL("/paket") },
  openGraph: {
    title: "Paket Dekorasi Bandung — FazDecore",
    description:
      "Temukan paket dekorasi terbaik FazDecore untuk acara pernikahan, ulang tahun, dan acara spesial lainnya.",
    url: ABSOLUTE_URL("/paket"),
    type: "website",
  },
};

export default function PaketPage() {
  return (
    <>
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
