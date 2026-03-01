export const FAQS = [
  {
    question: "Apakah Fazdecore menyediakan jasa layanan dekorasi murah Bandung?",
    answer:
      "Ya. Fazdecore fokus pada jasa layanan dekorasi murah Bandung untuk akad nikah, ulang tahun, khitanan, launching brand, dan acara keluarga. Kami menyesuaikan paket dekorasi dengan tema dan anggaran Anda tanpa mengurangi kualitas hasil akhir.",
  },
  {
    question: "Apa saja layanan dekorasi yang tersedia di Bandung?",
    answer:
      "Fazdecore menyediakan dekorasi akad nikah, lamaran, ulang tahun, khitanan, aqiqah, dekorasi rumah, hingga styling panggung dan photobooth di wilayah Bandung dan sekitarnya.",
  },
  {
    question: "Apakah ada paket dekorasi murah untuk acara keluarga?",
    answer:
      "Kami memiliki paket dekorasi murah Bandung yang fleksibel untuk acara keluarga. Tim kami membantu menyesuaikan konsep dan dekorasi agar tetap elegan tanpa melebihi budget.",
  },
  {
    question: "Bisakah survey lokasi dilakukan sebelum menentukan dekorasi?",
    answer:
      "Ya, kami siap melakukan survey lokasi di Bandung untuk memastikan dekorasi sesuai kebutuhan acara serta menyesuaikan ukuran venue dan alur tamu.",
  },
  {
    question: "Bagaimana cara memesan layanan dekorasi Fazdecore?",
    answer:
      "Anda dapat menghubungi tim Fazdecore melalui WhatsApp atau formulir kontak. Kami akan menjadwalkan konsultasi, memberikan rekomendasi dekorasi Bandung terbaik, dan menyiapkan penawaran resmi.",
  },
];

export default function FAQSection() {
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
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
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
        </div>
      </div>
    </section>
  );
}
