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
    <section className="py-16">
      <div className="container-section">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">
          <div className="lg:w-1/3">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4" data-aos="fade-up">
              <span className="heading-gradient">Pertanyaan</span>{" "}
              <span className="text-white">yang Sering Diajukan</span>
            </h2>
            <p className="text-light-gray text-sm lg:text-base leading-relaxed" data-aos="fade-up" data-aos-delay="150">
              Temukan jawaban atas kebutuhan dekorasi Anda di Bandung, mulai dari jenis layanan hingga proses pemesanan dan konsultasi.
            </p>
          </div>

          <div className="flex-1 space-y-6 mt-10 lg:mt-0">
            {FAQS.map((faq, index) => (
              <div
                key={faq.question}
                className="glass-panel border border-white/10 rounded-2xl p-6"
                data-aos="fade-up"
                data-aos-delay={index * 120}
              >
                <h3 className="text-lg lg:text-xl font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-light-gray text-sm lg:text-base leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
