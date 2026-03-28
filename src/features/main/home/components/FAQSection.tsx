import Link from "next/link";
import { FAQS, FAQ_HOME_COUNT } from "@/features/main/faq/data";

export default function FAQSection() {
  const visibleFaqs = FAQS.slice(0, FAQ_HOME_COUNT);

  return (
    <section className="container-section py-12 md:py-16">
      <div className="section-shell grid gap-8 p-6 md:grid-cols-[0.95fr_1.3fr] md:p-8 lg:p-10">
        <div>
          <p className="section-kicker mb-2">FAQ</p>
          <h2 className="section-title text-3xl md:text-4xl">Pertanyaan yang Sering Diajukan</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#776b5d] md:text-base">
            Ringkasan cepat terkait layanan, paket, dan proses kerja FazDecore agar Anda bisa mengambil keputusan lebih
            mudah.
          </p>
          <Link
            href="/faq"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#c5a46d] underline-offset-4 hover:underline"
          >
            Lihat semua pertanyaan
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="space-y-4">
          {visibleFaqs.map((faq, index) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-[#e7dccb] bg-[#fffdfa] p-5"
              data-aos="fade-up"
              data-aos-delay={index * 90}
            >
              <h3 className="text-lg font-semibold text-[#4f3d24]">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#776b5d] md:text-base">{faq.answer}</p>
            </div>
          ))}

          <div
            className="rounded-2xl border border-dashed border-[#e7dccb] bg-[#fdf8f2] p-5 text-center"
            data-aos="fade-up"
            data-aos-delay={FAQ_HOME_COUNT * 90}
          >
            <p className="text-sm text-[#776b5d]">
              Masih ada pertanyaan lain?{" "}
              <Link href="/faq" className="font-medium text-[#c5a46d] underline-offset-4 hover:underline">
                Baca halaman FAQ lengkap
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
