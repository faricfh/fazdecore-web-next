import Link from "next/link";

export default function SeoContentSection() {
  return (
    <section className="bg-dark-gray/80 py-16 text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl sm:text-4xl font-semibold mb-6" data-aos="fade-up">
          <span className="heading-gradient">Jasa Layanan Dekorasi Murah Bandung</span>{" "}
          <span className="text-white">yang Kreatif dan Profesional</span>
        </h2>
        <p className="text-base sm:text-lg text-light-gray" data-aos="fade-up" data-aos-delay="100">
          Fazdecore berfokus pada jasa layanan dekorasi murah Bandung yang ramah budget tanpa mengorbankan estetika.
          Tim kami menangani konsep dekorasi akad nikah, resepsi, khitanan, ulang tahun, hingga peluncuran bisnis
          dengan gaya kekinian yang cocok untuk warga Bandung Raya dan sekitarnya.
        </p>
        <p className="text-base sm:text-lg text-light-gray mt-6" data-aos="fade-up" data-aos-delay="150">
          Kami membantu Anda dari sesi konsultasi, pemilihan tema, sampai eksekusi dekorasi di lokasi acara.
          Telusuri koleksi lengkap kami di{" "}
          <Link href="/dekorasi" className="text-gold hover:text-white underline underline-offset-4">
            halaman dekorasi Fazdecore
          </Link>{" "}
          atau jelajahi{" "}
          <Link href="/kategori" className="text-gold hover:text-white underline underline-offset-4">
            kategori layanan dekorasi Bandung
          </Link>{" "}
          untuk menemukan paket yang paling sesuai.
        </p>

        <div className="grid gap-10 md:grid-cols-3 mt-12">
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-2xl font-semibold mb-4">
              <span className="heading-gradient">Layanan Dekorasi</span>{" "}
              <span className="text-white">Unggulan</span>
            </h3>
            <ul className="space-y-3 text-light-gray">
              <li>Dekorasi akad nikah, lamaran, dan resepsi dengan sentuhan elegan khas Bandung.</li>
              <li>Paket dekorasi murah untuk ulang tahun, khitanan, aqiqah, dan syukuran keluarga.</li>
              <li>Penataan photobooth, backdrop brand activation, dan corporate gathering.</li>
              <li>Styling dekorasi rumah, kantor, kafe, dan toko di area Bandung Raya.</li>
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="250">
            <h3 className="text-2xl font-semibold mb-4">
              <span className="heading-gradient">Area</span>{" "}
              <span className="text-white">Pelayanan</span>
            </h3>
            <ul className="space-y-3 text-light-gray">
              <li>Kota Bandung, Bandung Barat, Cimahi, dan Kabupaten Bandung.</li>
              <li>Siap roadshow ke Lembang, Soreang, Majalaya, dan kawasan Priangan Timur.</li>
              <li>Tim onsite memantau kualitas dekorasi hingga acara selesai.</li>
              <li>Dukungan vendor lokal untuk logistik yang lebih cepat dan efisien.</li>
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-2xl font-semibold mb-4">
              <span className="heading-gradient">Alasan</span>{" "}
              <span className="text-white">Memilih Fazdecore</span>
            </h3>
            <ul className="space-y-3 text-light-gray">
              <li>Paket jasa layanan dekorasi murah Bandung yang bisa dikustom sesuai budget.</li>
              <li>Inventori properti dekorasi lengkap untuk tema modern, klasik, rustic, sampai tropical.</li>
              <li>Konsultasi profesional dan rekomendasi layout agar alur tamu nyaman.</li>
              <li>Garansi hasil dekorasi rapi, fotogenik, dan siap diunggah ke media sosial.</li>
            </ul>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 mt-12">
          <div data-aos="fade-up" data-aos-delay="350">
            <h3 className="text-2xl font-semibold mb-4">
              <span className="heading-gradient">Proses Pemesanan</span>{" "}
              <span className="text-white">Cepat</span>
            </h3>
            <ol className="list-decimal list-inside space-y-3 text-light-gray">
              <li>Hubungi kami melalui WhatsApp untuk konsultasi gratis.</li>
              <li>Pilih paket atau minta proposal jasa layanan dekorasi murah Bandung yang disesuaikan.</li>
              <li>Tim kami melakukan survey lokasi untuk mematangkan konsep dan kebutuhan teknis.</li>
              <li>Eksekusi dekorasi dilakukan tepat waktu dengan supervisi onsite profesional.</li>
            </ol>
          </div>

          <div data-aos="fade-up" data-aos-delay="400">
            <h3 className="text-2xl font-semibold mb-4">
              <span className="heading-gradient">Siap</span>{" "}
              <span className="text-white">Menghidupkan Acara Anda</span>
            </h3>
            <p className="text-base sm:text-lg text-light-gray">
              Apapun kebutuhan dekorasi Anda, Fazdecore siap menjadi partner terpercaya untuk menghadirkan suasana
              acara yang berkesan. Percayakan dekorasi Bandung Anda pada tim profesional kami dan nikmati layanan yang
              responsif, transparan, dan penuh perhatian terhadap detail.
            </p>
            <p className="text-base sm:text-lg text-light-gray mt-4">
              Jadwalkan konsultasi sekarang dan dapatkan rekomendasi konsep terbaik dari spesialis jasa layanan dekorasi
              murah Bandung kami.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
