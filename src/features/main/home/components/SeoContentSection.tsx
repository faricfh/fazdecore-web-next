import Link from "next/link";

export default function SeoContentSection() {
  return (
    <section className="container-section py-12 md:py-16">
      <div className="section-shell p-6 md:p-10">
        <h2 className="section-title text-3xl md:text-4xl">Jasa Layanan Dekorasi Murah Bandung yang Elegan dan Profesional</h2>
        <p className="mt-5 text-sm leading-relaxed text-[#766a5b] md:text-base">
          Fazdecore berfokus pada jasa layanan dekorasi murah Bandung yang ramah budget tanpa mengorbankan estetika.
          Tim kami menangani konsep dekorasi akad nikah, resepsi, khitanan, ulang tahun, hingga peluncuran bisnis
          dengan gaya kekinian yang cocok untuk warga Bandung Raya dan sekitarnya.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#766a5b] md:text-base">
          Kami membantu Anda dari sesi konsultasi, pemilihan tema, sampai eksekusi dekorasi di lokasi acara. Telusuri
          koleksi lengkap kami di{" "}
          <Link href="/dekorasi" className="font-semibold text-[#8a6a3f] underline underline-offset-4">
            halaman dekorasi Fazdecore
          </Link>{" "}
          atau jelajahi{" "}
          <Link href="/kategori" className="font-semibold text-[#8a6a3f] underline underline-offset-4">
            kategori layanan dekorasi Bandung
          </Link>{" "}
          untuk menemukan paket yang paling sesuai.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-2xl font-semibold text-[#4e3b23]">Layanan Unggulan</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#766a5b] md:text-base">
              <li>Dekorasi akad nikah, lamaran, dan resepsi dengan sentuhan elegan khas Bandung.</li>
              <li>Paket dekorasi untuk ulang tahun, khitanan, aqiqah, dan syukuran keluarga.</li>
              <li>Penataan photobooth, backdrop brand activation, dan corporate gathering.</li>
              <li>Styling dekorasi rumah, kantor, kafe, dan toko di area Bandung Raya.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-[#4e3b23]">Area Pelayanan</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#766a5b] md:text-base">
              <li>Kota Bandung, Bandung Barat, Cimahi, dan Kabupaten Bandung.</li>
              <li>Siap roadshow ke Lembang, Soreang, Majalaya, dan kawasan Priangan Timur.</li>
              <li>Tim onsite memantau kualitas dekorasi hingga acara selesai.</li>
              <li>Dukungan vendor lokal untuk logistik yang lebih cepat dan efisien.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-[#4e3b23]">Kenapa Fazdecore</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#766a5b] md:text-base">
              <li>Paket yang bisa dikustom sesuai budget dan kebutuhan venue.</li>
              <li>Inventori properti dekorasi lengkap untuk berbagai gaya acara.</li>
              <li>Konsultasi profesional dan rekomendasi layout yang nyaman untuk tamu.</li>
              <li>Hasil rapi, fotogenik, dan siap memperkuat citra acara Anda.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
