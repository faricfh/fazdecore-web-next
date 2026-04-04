import HubungiButton from "@/features/main/shared/components/HubungiButton";


interface CtaSectionProps {
  title: string
  subtitle: string
  buttonLabel?: string
}

export default function CTASection({
  title,
  subtitle,
  buttonLabel = 'Hubungi via WhatsApp',
}: CtaSectionProps) {
  return (
    <section className="fd-cta-section">
      <span className="fd-cta-section__deco" aria-hidden>FazDecore</span>
      <h2 className="fd-cta-section__title">{title}</h2>
      <p className="fd-cta-section__sub">{subtitle}</p>
      <HubungiButton className="fd-btn fd-btn--dark" style={{ position: 'relative', zIndex: 1 }}>
        {buttonLabel}
      </HubungiButton>
    </section>
  )
}
