import Link from "next/link";

const LAYANAN_UNGGULAN = [
  "Dekorasi akad nikah, lamaran, dan resepsi dengan sentuhan elegan khas Bandung.",
  "Paket dekorasi untuk ulang tahun, khitanan, aqiqah, dan syukuran keluarga.",
  "Penataan photobooth, backdrop brand activation, dan corporate gathering.",
  "Styling dekorasi rumah, kantor, kafe, dan toko di area Bandung Raya.",
  "Dekorasi wisuda, baby shower, dan momen spesial lainnya.",
];

const AREA_PELAYANAN = [
  "Kota Bandung, Bandung Barat, Cimahi, dan Kabupaten Bandung.",
  "Siap roadshow ke Lembang, Soreang, Majalaya, dan kawasan Priangan Timur.",
  "Tim onsite memantau kualitas dekorasi hingga acara selesai.",
  "Dukungan vendor lokal untuk logistik yang lebih cepat dan efisien.",
  "Koordinasi langsung dengan pengelola venue untuk kemudahan setup.",
];

const KENAPA_FAZDECORE = [
  "Paket yang bisa dikustom sesuai budget dan kebutuhan venue.",
  "Inventori properti dekorasi lengkap untuk berbagai gaya acara.",
  "Konsultasi profesional dan rekomendasi layout yang nyaman untuk tamu.",
  "Hasil rapi, fotogenik, dan siap memperkuat citra acara Anda.",
  "Pengalaman menangani ratusan acara di Bandung dan sekitarnya.",
];

export default function LayananContentSection() {
  return (
    <section className="container-section py-12 md:py-16">
      {/* Intro */}
      <div className="section-shell p-6 md:p-10">
        <p className="section-kicker mb-3">Tentang Layanan Kami</p>
        <h2 className="section-title text-3xl md:text-4xl">
          Jasa Layanan Dekorasi Murah Bandung yang Elegan dan Profesional
        </h2>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#766a5b] md:text-base">
          Fazdecore berfokus pada jasa layanan dekorasi murah Bandung yang ramah budget tanpa
          mengorbankan estetika. Tim kami menangani konsep dekorasi akad nikah, resepsi, khitanan,
          ulang tahun, hingga peluncuran bisnis dengan gaya kekinian yang cocok untuk warga Bandung
          Raya dan sekitarnya.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#766a5b] md:text-base">
          Kami membantu Anda dari sesi konsultasi, pemilihan tema, sampai eksekusi dekorasi di
          lokasi acara. Telusuri koleksi lengkap kami di{" "}
          <Link href="/dekorasi" className="font-semibold text-[#8a6a3f] underline underline-offset-4">
            halaman dekorasi Fazdecore
          </Link>{" "}
          atau jelajahi{" "}
          <Link href="/kategori" className="font-semibold text-[#8a6a3f] underline underline-offset-4">
            kategori layanan dekorasi Bandung
          </Link>{" "}
          untuk menemukan paket yang paling sesuai.
        </p>

        {/* Grid 3 kolom */}
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold text-[#4e3b23]">Layanan Unggulan</h3>
            <ul className="mt-4 space-y-3">
              {LAYANAN_UNGGULAN.map((item, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-[#766a5b] md:text-base">
                  <span className="mt-0.5 flex-shrink-0 text-[#a07848]">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#4e3b23]">Area Pelayanan</h3>
            <ul className="mt-4 space-y-3">
              {AREA_PELAYANAN.map((item, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-[#766a5b] md:text-base">
                  <span className="mt-0.5 flex-shrink-0 text-[#a07848]">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#4e3b23]">Kenapa Fazdecore</h3>
            <ul className="mt-4 space-y-3">
              {KENAPA_FAZDECORE.map((item, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-[#766a5b] md:text-base">
                  <span className="mt-0.5 flex-shrink-0 text-[#a07848]">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Proses Kerja */}
      <div className="mt-8 section-shell p-6 md:p-10">
        <h2 className="section-title text-2xl md:text-3xl">Proses Kerja Kami</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#766a5b] md:text-base">
          Dari konsultasi awal hingga hari-H, kami hadir di setiap tahap untuk memastikan dekorasi
          acara Anda berjalan sempurna.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {[
            { step: "01", title: "Konsultasi", desc: "Diskusi kebutuhan, tema, dan anggaran acara Anda bersama tim kami." },
            { step: "02", title: "Penawaran", desc: "Kami menyiapkan proposal dan estimasi harga yang transparan." },
            { step: "03", title: "Eksekusi", desc: "Tim profesional kami setup dekorasi tepat waktu sesuai rencana." },
            { step: "04", title: "Selesai", desc: "Acara berlangsung indah dan berkesan. Kami standby hingga usai." },
          ].map(({ step, title, desc }) => (
            <div key={step} className="rounded-2xl border border-[#e7dccb] bg-[#fdf8f2] p-5">
              <p className="text-3xl font-bold text-[#d4b896]">{step}</p>
              <h3 className="mt-2 text-base font-semibold text-[#4e3b23]">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#776b5d]">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 rounded-2xl border border-[#e7dccb] bg-[#fdf8f2] p-6 text-center md:p-10">
        <p className="text-sm font-medium text-[#4f3d24] md:text-base">
          Siap wujudkan dekorasi impian Anda?
        </p>
        <p className="mt-1 text-sm text-[#776b5d]">
          Konsultasikan kebutuhan acara Anda sekarang. Gratis dan tanpa komitmen.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/#jadwal" className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 text-sm">
            Konsultasi Gratis
          </Link>
          <Link
            href="/paket"
            className="inline-flex items-center gap-2 rounded-full border border-[#c9a87a] px-6 py-2.5 text-sm font-medium text-[#7a5c35] transition hover:bg-[#f5ece0]"
          >
            Lihat Paket
          </Link>
        </div>
      </div>
    </section>
  );
}
