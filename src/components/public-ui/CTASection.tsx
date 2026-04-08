import WhatsAppButton from "@/components/public-ui/WhatsAppButton"

interface CtaSectionProps {
  title: string
  subtitle: string
  buttonLabel?: string
}

export default function CTASection({
  title,
  subtitle,
  buttonLabel = 'Chat WhatsApp Sekarang',
}: CtaSectionProps) {
  return (
    <section className="fd-cta-section">
      <span className="fd-cta-section__deco" aria-hidden>FazDecore</span>
      <h2 className="fd-cta-section__title">{title}</h2>
      <p className="fd-cta-section__sub">{subtitle}</p>
      <WhatsAppButton className="fd-btn fd-btn--dark" style={{ position: 'relative', zIndex: 1 }}>
        {buttonLabel}
      </WhatsAppButton>
    </section>
  )
}
