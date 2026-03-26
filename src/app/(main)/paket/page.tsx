import GridPaket from "@/features/main/paket/components/GridPaket";
import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";
import { Suspense } from "react";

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
    <section className="page-bg container-section py-10 md:py-12">
      <div className="mb-8">
        <p className="section-kicker mb-2">Layanan Bundel</p>
        <h1 className="section-title text-4xl">Paket Dekorasi FazDecore</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
          Paket dekorasi lengkap yang sudah mencakup semua kebutuhan acara Anda. Hubungi kami untuk konsultasi gratis
          dan penawaran terbaik.
        </p>
      </div>

      <Suspense fallback={<p className="text-[#776b5a]">Memuat konten...</p>}>
        <GridPaket />
      </Suspense>
    </section>
  );
}
