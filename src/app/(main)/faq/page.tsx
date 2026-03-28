import FAQList from "@/features/main/faq/components/FAQList";
import FaqJsonLd from "@/features/main/seo/components/FaqJsonLd";
import { Metadata } from "next";
import { ABSOLUTE_URL } from "@/constants/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ — Pertanyaan Seputar Layanan Dekorasi FazDecore",
  description:
    "Temukan jawaban atas pertanyaan umum seputar layanan dekorasi FazDecore: cara pemesanan, area layanan, sistem pembayaran, dan detail paket dekorasi murah Bandung.",
  alternates: { canonical: ABSOLUTE_URL("/faq") },
  openGraph: {
    title: "FAQ — Pertanyaan Seputar Layanan Dekorasi FazDecore",
    description:
      "Jawaban lengkap atas pertanyaan umum seputar layanan, paket, dan proses kerja dekorasi FazDecore Bandung.",
    url: ABSOLUTE_URL("/faq"),
    type: "website",
  },
};

export default function FAQPage() {
  return (
    <>
      <FaqJsonLd />
      <section className="page-bg container-section py-10 md:py-12">
        <div className="mb-8">
          <p className="section-kicker mb-2">FAQ</p>
          <h1 className="section-title text-4xl">Pertanyaan yang Sering Diajukan</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#786b5b] md:text-base">
            Semua yang perlu Anda ketahui tentang layanan, paket, proses pemesanan, dan cara kerja FazDecore — tersusun
            rapi dalam satu halaman.
          </p>
        </div>

        <FAQList />

        <div className="mt-10 rounded-2xl border border-[#e7dccb] bg-[#fdf8f2] p-6 text-center md:p-8">
          <p className="text-sm font-medium text-[#4f3d24] md:text-base">Tidak menemukan jawaban yang Anda cari?</p>
          <p className="mt-1 text-sm text-[#776b5d]">
            Tim kami siap membantu melalui WhatsApp atau konsultasi langsung.
          </p>
          <Link
            href="/#jadwal"
            className="btn-gold mt-4 inline-flex items-center gap-2 px-6 py-2.5 text-sm"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </>
  );
}
