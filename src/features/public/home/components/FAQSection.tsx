import { SectionTag } from '@/components/public-ui/SectionTag'
import FaqService from '@/features/admin/faq/api/faq.service'
import FAQAccordion from './FAQAccordion'

export default async function FAQSection() {
  const { data: faqItems } = await FaqService.getListFaq({ sort: 'urutan' })

  return (
    <section className="fd-section text-center">
      <SectionTag centered>FAQ</SectionTag>
      <h2
        className="heading-display mb-10"
        style={{ fontSize: '2.25rem' }}
      >
        Yang Sering <em>Ditanyakan</em>
      </h2>

      <FAQAccordion items={faqItems} />
    </section>
  )
}
