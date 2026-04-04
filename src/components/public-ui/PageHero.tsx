interface PageHeroProps {
  tag: string
  title: React.ReactNode
  subtitle: string
}

export default function PageHero({ tag, title, subtitle }: PageHeroProps) {
  return (
    <section className="fd-page-hero">
      <p className="fd-page-hero__tag">{tag}</p>
      <h1 className="fd-page-hero__h1">{title}</h1>
      <p className="fd-page-hero__sub">{subtitle}</p>
    </section>
  )
}
