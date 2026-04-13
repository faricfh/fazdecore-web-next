'use client'

import { useState } from 'react'
import { SectionTag } from '@/components/public-ui/SectionTag'

const faqItems = [
  {
    q: 'Berapa kisaran harga dekorasi di FazDecore?',
    a: 'Harga kami mulai dari Rp 499.000 tergantung jenis acara, tema, dan lokasi. Semua bisa disesuaikan dengan budget keluarga Anda tanpa mengurangi kualitas.',
  },
  {
    q: 'Apa saja acara yang bisa didekorasi?',
    a: 'Kami melayani berbagai acara keluarga seperti ulang tahun, aqiqah, khitanan, akad nikah, lamaran, tasyakuran, dan masih banyak lagi di wilayah Bandung dan sekitarnya.',
  },
  {
    q: 'Bagaimana cara mulai konsultasi dengan FazDecore?',
    a: 'Cukup hubungi kami via WhatsApp, ceritakan acara dan tanggalnya, dan tim kami akan bantu dari awal sampai hari H.',
  },
  {
    q: 'Apakah tema dan dekorasi bisa disesuaikan?',
    a: 'Tentu. Semua dekorasi bisa dikustomisasi sesuai tema dan keinginan Anda. Tidak ada yang terlalu unik untuk kami wujudkan.',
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
