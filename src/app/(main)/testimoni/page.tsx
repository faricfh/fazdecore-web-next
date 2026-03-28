import TestimoniGrid from "@/features/main/testimoni/components/TestimoniGrid";
import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";
import { Suspense } from "react";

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
    <section className="page-bg container-section py-10 md:py-12">
      <div className="mb-8">
        <p className="section-kicker mb-2">Ulasan Klien</p>
        <h1 className="section-title text-4xl">Apa Kata Klien FazDecore</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
          Review jujur dari semua klien yang sudah mempercayakan dekorasi acara spesial mereka kepada kami.
        </p>
      </div>

      <Suspense fallback={<p className="text-[#776b5a]">Memuat testimoni...</p>}>
        <TestimoniGrid />
      </Suspense>
    </section>
  );
}
