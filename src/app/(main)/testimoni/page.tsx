import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";
import PageHero from "@/features/main/shared/components/PageHero";
import TestimoniStats from "@/features/main/testimoni/components/TestimoniStats";
import TestimoniFullGrid from "@/features/main/testimoni/components/TestimoniFullGrid";
import CTASection from "@/features/main/shared/components/CTASection";

export const metadata: Metadata = {
  title: "Testimoni Klien — FazDecore",
  description:
    "Baca review dan testimoni jujur dari klien FazDecore yang sudah menggunakan layanan dekorasi untuk pernikahan, ulang tahun, dan acara spesial lainnya di Bandung.",
  alternates: { canonical: ABSOLUTE_URL("/testimoni") },
  openGraph: {
    title: "Testimoni Klien — FazDecore",
    description:
      "Review nyata dari klien yang sudah mempercayakan dekorasi acara spesial mereka kepada FazDecore.",
    url: ABSOLUTE_URL("/testimoni"),
    type: "website",
  },
};

export default function TestimoniPage() {
  return (
    <>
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
        subtitle="Konsultasikan acara Anda sekarang — gratis dan tanpa komitmen"
        buttonLabel="Hubungi via WhatsApp"
      />
    </>
  );
}
