export const FAQS = [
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
    <section className="py-16 bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-semibold mb-8" data-aos="fade-up">
          Pertanyaan Seputar Layanan Dekorasi Bandung
        </h2>
        <div className="space-y-6">
          {FAQS.map((faq, index) => (
            <div
              key={faq.question}
              className="border border-white/10 rounded-xl p-6 bg-dark-gray-300/40"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
              <p className="text-light-gray text-base leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

