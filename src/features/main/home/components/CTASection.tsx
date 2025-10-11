"use client";

import Image from "next/image";

const COMING_SOON = true;

export default function CTASection() {
  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div className="container-section">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 md:p-10 border border-white/10 text-center mx-auto max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
            Cek Katalog <span className="heading-gradient">Dekorasi</span> di Aplikasi Kami
          </h2>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
            Semua dekorasi ada dalam satu aplikasi. Lihat inspirasi, simpan favorit, lalu lanjutkan obrolan dengan tim
            FazDecore untuk menyesuaikan paket jasa layanan dekorasi murah Bandung yang Anda butuhkan.{" "}
            <span className="block mt-2 font-medium text-white">Lebih cepat, praktis, dan selalu up-to-date!</span>
          </p>

          <div className="flex items-center justify-center">
            {COMING_SOON ? (
              <div
                aria-label="Segera hadir di Google Play"
                className="opacity-90 hover:opacity-100 transition pointer-events-none select-none"
              >
                <Image
                  src="/images/google-play-badge.png"
                  alt="Segera hadir di Google Play"
                  width={560}
                  height={168}
                  className="w-44 sm:w-56 md:w-64 h-auto mx-auto"
                  sizes="(min-width: 768px) 256px, (min-width: 640px) 224px, 176px"
                  priority
                />
              </div>
            ) : (
              <a
                href={process.env.NEXT_PUBLIC_PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Unduh di Google Play"
                className="opacity-90 hover:opacity-100 transition inline-block"
              >
                <Image
                  src="/images/google-play-badge.png"
                  alt="Unduh di Google Play"
                  width={560}
                  height={168}
                  className="w-44 sm:w-56 md:w-64 h-auto mx-auto"
                  sizes="(min-width: 768px) 256px, (min-width: 640px) 224px, 176px"
                  priority
                />
              </a>
            )}
          </div>

          <p className="text-xs sm:text-sm text-gray-400 mt-5 sm:mt-6">
            {COMING_SOON
              ? "Belum tersedia - sebentar lagi bisa kamu gunakan untuk cek katalog jasa layanan dekorasi murah Bandung langsung dari ponselmu."
              : "Sudah bisa kamu unduh di Google Play untuk melihat paket jasa layanan dekorasi murah Bandung dari FazDecore."}
          </p>
        </div>
      </div>
    </section>
  );
}
