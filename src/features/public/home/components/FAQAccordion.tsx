'use client'

import { useState } from 'react'
import { Faq } from '@/features/admin/faq/types'

export default function FAQAccordion({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="fd-faq-wrap">
      {items.map((item, i) => (
        <div
          key={item.id ?? i}
          className={`fd-faq-item${openIndex === i ? ' open' : ''}`}
        >
          <div
            className="fd-faq-item__q"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            {item.pertanyaan}
            <span className="fd-faq-item__icon">+</span>
          </div>
          <div className="fd-faq-item__a">{item.jawaban}</div>
        </div>
      ))}
    </div>
  )
}
