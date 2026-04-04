import PageHero from "@/components/public-ui/PageHero"
import GaleriGridFull from "@/features/main/galeri/components/GaleriGridFull"
import CTASection from "@/features/main/shared/components/CTASection"


export const metadata = {
  title: 'Galeri Karya — FazDecore',
  description: 'Kumpulan portofolio dekorasi FazDecore untuk berbagai acara di Bandung.',
}

export default function GaleriPage() {
  return (
    <>
      <PageHero
        tag="Portofolio"
        title={<>Galeri <em>Karya</em> Kami</>}
        subtitle="Kumpulan dokumentasi dekorasi yang sudah kami kerjakan untuk berbagai acara spesial di Bandung dan sekitarnya."
      />
      <GaleriGridFull />
      <CTASection
        title="Wujudkan Dekorasi Impian Anda?"
        subtitle="Konsultasi gratis · Survei lokasi · Custom sesuai budget"
      />
    </>
  )
}