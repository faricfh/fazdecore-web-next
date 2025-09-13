import Script from "next/script";

interface ProfessionalServiceJsonLdProps {
  name?: string;
  url?: string;
  description?: string;
  logo?: string;
  areaServed?: string;
  type?:
    | "ProfessionalService"
    | "LocalBusiness"
    | "HomeAndConstructionBusiness"
    | "EventVenue";
}

export default function ProfessionalServiceJsonLd({
  name = "Fazdecore",
  url = "https://fazdecore.com",
  description =
    "Layanan dekorasi profesional untuk akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya.",
  logo = "https://fazdecore.com/images/logo/logo-square.png",
  areaServed = "ID",
  type = "ProfessionalService",
}: ProfessionalServiceJsonLdProps) {
  const json = {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url,
    description,
    logo,
    areaServed,
    inLanguage: "id-ID",
    sameAs: [] as string[],
  };

  return (
    <Script id="jsonld-professionalservice" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
  );
}

