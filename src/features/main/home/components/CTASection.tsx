"use client";

import Image from "next/image";
import HubungiButton from "./HubungiButton";

const COMING_SOON = true;

export default function CTASection() {
  return (
    <section className="container-section py-12 md:py-16">
      <div className="section-shell overflow-hidden p-6 text-center md:p-10">
        <p className="section-kicker mb-2">Mulai Sekarang</p>
        <h2 className="section-title text-3xl md:text-4xl">Siap Wujudkan Dekorasi Acara Anda?</h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#776b5b] md:text-base">
          Konsultasi gratis via WhatsApp untuk menentukan konsep, budget, dan paket dekorasi terbaik sesuai acara Anda.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <HubungiButton className="btn-gold">Hubungi Sekarang</HubungiButton>
          {COMING_SOON ? (
            <div aria-label="Segera hadir di Google Play" className="opacity-90 select-none">
              <Image
                src="/images/google-play-badge.png"
                alt="Segera hadir di Google Play"
                width={560}
                height={168}
                className="h-auto w-44 sm:w-52"
                sizes="(min-width: 640px) 208px, 176px"
                priority
              />
            </div>
          ) : (
            <a
              href={process.env.NEXT_PUBLIC_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Unduh di Google Play"
            >
              <Image
                src="/images/google-play-badge.png"
                alt="Unduh di Google Play"
                width={560}
                height={168}
                className="h-auto w-44 sm:w-52"
                sizes="(min-width: 640px) 208px, 176px"
                priority
              />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
