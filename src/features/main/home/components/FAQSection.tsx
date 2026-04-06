'use client'

import { useState } from 'react'
import { SectionTag } from '@/components/public-ui/SectionTag'

const faqItems = [
  {
    q: 'Apakah FazDecore menyediakan jasa dekorasi murah di Bandung?',
    a: 'Ya. FazDecore fokus pada jasa dekorasi Bandung dengan harga terjangkau untuk berbagai jenis acara, disesuaikan dengan tema dan anggaran tanpa mengurangi kualitas.',
  },
  {
    q: 'Apa saja layanan yang tersedia?',
    a: 'Dekorasi akad nikah, lamaran, ulang tahun, khitanan, aqiqah, dekorasi rumah, panggung, photobooth, dan event perusahaan di wilayah Bandung dan sekitarnya.',
  },
  {
    q: 'Bagaimana cara memesan layanan FazDecore?',
    a: 'Hubungi kami via WhatsApp atau formulir kontak. Tim akan menjadwalkan konsultasi dan menyiapkan penawaran sesuai kebutuhan Anda.',
  },
  {
    q: 'Apakah bisa custom sesuai tema dan budget?',
    a: 'Tentu. Semua paket bisa dikustomisasi sesuai tema dan budget. Konsultasikan kebutuhan Anda dan tim kami akan memberikan solusi terbaik.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="fd-section text-center">
      <SectionTag centered>FAQ</SectionTag>
      <h2
        className="heading-display mb-10"
        style={{ fontSize: '2.25rem' }}
      >
        Yang Sering <em>Ditanyakan</em>
      </h2>

      <div className="fd-faq-wrap">
        {faqItems.map((item, i) => (
          <div
            key={i}
            className={`fd-faq-item${openIndex === i ? ' open' : ''}`}
          >
            <div
              className="fd-faq-item__q"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              {item.q}
              <span className="fd-faq-item__icon">+</span>
            </div>
            <div className="fd-faq-item__a">{item.a}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
